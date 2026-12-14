"""Dynamic DB-backed email notification service.

Reads SMTP sender email, app password, host, port, and SuperAdmin recipient
(`primary_email`) directly from `SiteSetting` in SQLite on every send so
SuperAdmin can update credentials anytime from the Site Settings page.
"""

import logging
import smtplib
import threading
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Iterable, Optional

from django.db import close_old_connections

from .models import SiteSetting

logger = logging.getLogger(__name__)


def _get_setting(key: str, default: str = '') -> str:
    obj = SiteSetting.objects.filter(key=key).first()
    if not obj or obj.value is None:
        return default
    return str(obj.value).strip()


def get_email_config() -> dict:
    smtp_email = _get_setting('smtp_email', '')
    smtp_app_password = _get_setting('smtp_app_password', '')
    smtp_host = _get_setting('smtp_host', 'smtp.gmail.com') or 'smtp.gmail.com'
    try:
        smtp_port = int(_get_setting('smtp_port', '587') or '587')
    except ValueError:
        smtp_port = 587
    admin_email = _get_setting('primary_email', '') or smtp_email
    company_name = _get_setting('company_name', 'Araxxa Foods Private Limited')
    return {
        'smtp_email': smtp_email,
        'smtp_app_password': smtp_app_password,
        'smtp_host': smtp_host,
        'smtp_port': smtp_port,
        'admin_email': admin_email,
        'company_name': company_name,
    }


def _send_sync(to_emails: Iterable[str], subject: str, html_body: str, text_body: str = '') -> tuple[bool, str]:
    close_old_connections()
    recipients = [e.strip() for e in to_emails if e and '@' in e]
    if not recipients:
        return False, 'No valid recipient email.'

    cfg = get_email_config()
    sender = cfg['smtp_email']
    password = cfg['smtp_app_password'].replace(' ', '')  # Gmail app passwords allow spaces
    if not sender or not password:
        return False, 'SMTP email or app password is not configured in Site Settings.'

    msg = MIMEMultipart('alternative')
    msg['Subject'] = subject
    msg['From'] = f"{cfg['company_name']} <{sender}>"
    msg['To'] = ', '.join(recipients)
    if text_body:
        msg.attach(MIMEText(text_body, 'plain', 'utf-8'))
    msg.attach(MIMEText(html_body, 'html', 'utf-8'))

    try:
        with smtplib.SMTP(cfg['smtp_host'], cfg['smtp_port'], timeout=20) as server:
            server.ehlo()
            server.starttls()
            server.login(sender, password)
            server.sendmail(sender, recipients, msg.as_string())
        return True, f'Sent to {", ".join(recipients)}'
    except Exception as exc:
        logger.warning('Dynamic email send failed: %s', exc)
        return False, str(exc)
    finally:
        close_old_connections()


def send_dynamic_email_async(to_emails: Iterable[str], subject: str, html_body: str, text_body: str = ''):
    threading.Thread(
        target=_send_sync,
        args=(list(to_emails), subject, html_body, text_body),
        daemon=True,
    ).start()


def _wrap_html(title: str, subtitle: str, body_html: str) -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;background:#FBF5E8;padding:28px 16px;color:#2E0710;">
      <div style="max-width:600px;margin:0 auto;background:#FFFDF8;border:1px solid #C9A24B;border-radius:16px;overflow:hidden;">
        <div style="background:#4A0E1A;padding:20px 24px;color:#FBF5E8;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#EBCB8B;">UJAS · Araxxa Foods Private Limited</div>
          <h2 style="margin:6px 0 0;font-size:22px;color:#F7E3B5;">{title}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:#F7EDD9;">{subtitle}</p>
        </div>
        <div style="padding:24px;font-size:14px;line-height:1.6;">
          {body_html}
        </div>
        <div style="padding:14px 24px;background:#FAF4E6;border-top:1px solid #E5D7BF;font-size:11px;color:#6B4A35;">
          Automated notification from the UJAS / Araxxa Foods database-driven portal.
        </div>
      </div>
    </div>
    """


def send_lead_confirmed_emails(lead):
    """Send thank-you email to the lead's company email + alert email to SuperAdmin."""
    cfg = get_email_config()
    if lead.primary_email:
        html = _wrap_html(
            'Thank You for Connecting With Us',
            f'Reference ID: {lead.ref_id}',
            f"""
            <p>Dear {lead.contact_person_name or lead.company_name or 'Partner'},</p>
            <p>Thank you for sharing your details with <strong>{cfg['company_name']}</strong>.
            Our commercial team has recorded your inquiry under reference <strong>{lead.ref_id}</strong>
            and will connect with you shortly.</p>
            <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:13px;">
              <tr><td style="padding:6px 0;color:#6B4A35;">Company</td><td style="padding:6px 0;font-weight:bold;">{lead.company_name or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Phone</td><td style="padding:6px 0;font-weight:bold;">{lead.primary_phone or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Quantity / Spec</td><td style="padding:6px 0;font-weight:bold;">{lead.quantity or '—'} {lead.grade_spec or ''}</td></tr>
            </table>
            <p style="margin-top:18px;">Warm regards,<br/><strong>{cfg['company_name']}</strong></p>
            """,
        )
        send_dynamic_email_async(
            [lead.primary_email],
            f'Thank You for Connecting — {lead.ref_id} | {cfg["company_name"]}',
            html,
        )

    if cfg['admin_email']:
        admin_html = _wrap_html(
            f'New Confirmed Lead: {lead.ref_id}',
            f'Submitted by {lead.rep_name or "Portal Rep"}',
            f"""
            <p>A new commercial lead has been verified and confirmed in the portal.</p>
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <tr><td style="padding:6px 0;color:#6B4A35;">Ref ID</td><td style="padding:6px 0;font-weight:bold;">{lead.ref_id}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Company</td><td style="padding:6px 0;font-weight:bold;">{lead.company_name or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Contact</td><td style="padding:6px 0;font-weight:bold;">{lead.contact_person_name or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Phone</td><td style="padding:6px 0;font-weight:bold;">{lead.primary_phone or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Email</td><td style="padding:6px 0;font-weight:bold;">{lead.primary_email or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">GSTIN</td><td style="padding:6px 0;font-weight:bold;">{lead.gst_number or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Notes</td><td style="padding:6px 0;">{lead.written_notes or '—'}</td></tr>
            </table>
            """,
        )
        send_dynamic_email_async(
            [cfg['admin_email']],
            f'New Commercial Lead {lead.ref_id}: {lead.company_name or lead.contact_person_name or "Review"}',
            admin_html,
        )


def send_inquiry_alert_emails(
    category_label: str,
    name: str,
    email: Optional[str] = '',
    phone: str = '',
    company: str = '',
    detail: str = '',
):
    """Send thank-you email to inquirer + alert email to SuperAdmin primary email."""
    cfg = get_email_config()
    if email and '@' in email:
        user_html = _wrap_html(
            f'Thank You for Your {category_label}',
            cfg['company_name'],
            f"""
            <p>Dear {name or company or 'Valued Partner'},</p>
            <p>We have received your <strong>{category_label}</strong>. Our team will review your message and get back to you promptly.</p>
            <p style="background:#FAF6EE;padding:12px;border-radius:10px;border:1px solid #EAE0CC;font-size:13px;">{detail or 'Submitted via website form.'}</p>
            <p style="margin-top:16px;">Best regards,<br/><strong>{cfg['company_name']}</strong></p>
            """,
        )
        send_dynamic_email_async([email], f'We Received Your {category_label} | {cfg["company_name"]}', user_html)

    if cfg['admin_email']:
        admin_html = _wrap_html(
            f'New {category_label}',
            f'From {name or company or "Website Visitor"}',
            f"""
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <tr><td style="padding:6px 0;color:#6B4A35;">Name</td><td style="padding:6px 0;font-weight:bold;">{name or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Company</td><td style="padding:6px 0;font-weight:bold;">{company or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Email</td><td style="padding:6px 0;font-weight:bold;">{email or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Phone</td><td style="padding:6px 0;font-weight:bold;">{phone or '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#6B4A35;">Details</td><td style="padding:6px 0;">{detail or '—'}</td></tr>
            </table>
            """,
        )
        send_dynamic_email_async([cfg['admin_email']], f'New {category_label}: {name or company or "Website"}', admin_html)
