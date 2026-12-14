import re
from typing import Any, Dict, List, Optional, Tuple

try:
    import phonenumbers
    from phonenumbers import NumberParseException, PhoneNumberFormat, PhoneNumberType
except ImportError:  # pragma: no cover
    phonenumbers = None

EMAIL_REGEX = re.compile(r'^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$')
GSTIN_REGEX = re.compile(r'^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$')
PAN_REGEX = re.compile(r'^[A-Z]{5}[0-9]{4}[A-Z]$')
CIN_REGEX = re.compile(r'^[UL][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$')
IEC_REGEX = re.compile(r'^[A-Z0-9]{10}$')
PINCODE_REGEX = re.compile(r'^[1-9][0-9]{5}$')

GST_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

GST_STATE_CODES: Dict[str, str] = {
    '01': 'Jammu & Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh',
    '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan',
    '09': 'Uttar Pradesh', '10': 'Bihar', '11': 'Sikkim', '12': 'Arunachal Pradesh',
    '13': 'Nagaland', '14': 'Manipur', '15': 'Mizoram', '16': 'Tripura',
    '17': 'Meghalaya', '18': 'Assam', '19': 'West Bengal', '20': 'Jharkhand',
    '21': 'Odisha', '22': 'Chhattisgarh', '23': 'Madhya Pradesh', '24': 'Gujarat',
    '26': 'Dadra & Nagar Haveli and Daman & Diu', '27': 'Maharashtra', '29': 'Karnataka',
    '30': 'Goa', '31': 'Lakshadweep', '32': 'Kerala', '33': 'Tamil Nadu',
    '34': 'Puducherry', '35': 'Andaman & Nicobar Islands', '36': 'Telangana',
    '37': 'Andhra Pradesh', '38': 'Ladakh',
}

COMMON_EMAIL_TYPOS = {
    'gmial.com': 'gmail.com',
    'gmai.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gmail.co': 'gmail.com',
    'yaho.com': 'yahoo.com',
    'yahoo.co': 'yahoo.com',
    'hotmial.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
}

# Known certifying / accreditation / third-party issuer markers so their emails never pollute lead fields
ISSUER_KEYWORDS = (
    'universalcertification',
    'universalcertifications',
    'robustcertification',
    'robustcertifications',
    'tuv',
    'bureauveritas',
    'intertek',
    'sgs.com',
    'dnv.com',
    'bsigroup',
    'nabcb',
    'iaf.nu',
    'ukas.com',
    'egac',
    'jas-anz',
    'iso.org',
    'qci',
    'accreditation',
    'certifications',
    'certification',
)

SPOKEN_DIGITS = {
    'zero': '0', 'oh': '0', 'o': '0',
    'one': '1', 'two': '2', 'three': '3', 'four': '4',
    'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
}


def normalize_spoken_numbers(text: str) -> str:
    """Convert sequences like 'nine eight seven six five' into digits."""
    if not text:
        return text
    tokens = text.split()
    out: List[str] = []
    run: List[str] = []
    for tok in tokens:
        clean = re.sub(r'[^a-zA-Z]', '', tok).lower()
        if clean in SPOKEN_DIGITS:
            run.append(SPOKEN_DIGITS[clean])
        else:
            if len(run) >= 4:
                out.append(''.join(run))
            else:
                out.extend(run)
            run = []
            out.append(tok)
    if len(run) >= 4:
        out.append(''.join(run))
    else:
        out.extend(run)
    return ' '.join(out)


def repair_ocr_digits(value: str) -> str:
    """Repair classic OCR confusions ONLY inside numeric fields."""
    trans = str.maketrans({'O': '0', 'o': '0', 'I': '1', 'l': '1', 'S': '5', 's': '5', 'B': '8'})
    return value.translate(trans)


def is_issuer_or_third_party_email(email: str) -> bool:
    domain = email.lower().split('@')[-1] if '@' in email else email.lower()
    return any(kw in domain for kw in ISSUER_KEYWORDS)


def validate_phone(raw: str, default_region: str = 'IN') -> Dict[str, Any]:
    cleaned = (raw or '').strip()
    if not cleaned:
        return {'valid': False, 'normalized': '', 'type': 'unknown', 'message': 'Empty phone number'}
    repaired = cleaned
    if phonenumbers is None:
        digits = re.sub(r'\D', '', repair_ocr_digits(cleaned))
        ok = 10 <= len(digits) <= 13
        return {
            'valid': ok,
            'normalized': f'+91{digits[-10:]}' if len(digits) == 10 else f'+{digits}' if ok else cleaned,
            'type': 'mobile' if ok and digits[-10] in '6789' else 'landline',
            'message': 'Valid phone' if ok else 'Invalid phone length',
        }
    for candidate in (cleaned, repair_ocr_digits(cleaned)):
        try:
            parsed = phonenumbers.parse(candidate, default_region)
            if phonenumbers.is_valid_number(parsed):
                ntype = phonenumbers.number_type(parsed)
                kind = (
                    'mobile'
                    if ntype in (PhoneNumberType.MOBILE, PhoneNumberType.FIXED_LINE_OR_MOBILE)
                    else 'landline'
                )
                return {
                    'valid': True,
                    'normalized': phonenumbers.format_number(parsed, PhoneNumberFormat.E164),
                    'type': kind,
                    'repaired': candidate != repaired,
                    'message': 'Validated E.164 phone' + (' (OCR digits repaired)' if candidate != repaired else ''),
                }
        except NumberParseException:
            continue
    return {'valid': False, 'normalized': cleaned, 'type': 'unknown', 'message': 'Failed libphonenumber validation'}


def validate_email(raw: str) -> Dict[str, Any]:
    cleaned = (raw or '').strip().lower().strip('.,;:')
    if not cleaned:
        return {'valid': False, 'normalized': '', 'suggestion': '', 'is_issuer': False, 'message': 'Empty email'}
    if not EMAIL_REGEX.match(cleaned):
        return {'valid': False, 'normalized': cleaned, 'suggestion': '', 'is_issuer': False, 'message': 'Invalid email syntax'}
    domain = cleaned.split('@')[1]
    suggestion = ''
    if domain in COMMON_EMAIL_TYPOS:
        suggestion = cleaned.split('@')[0] + '@' + COMMON_EMAIL_TYPOS[domain]
    issuer_flag = is_issuer_or_third_party_email(cleaned)
    msg = (
        'Belongs to certifying body / issuer — excluded from lead primary email'
        if issuer_flag
        else (f'Possible typo: did you mean {suggestion}?' if suggestion else 'Valid RFC email format')
    )
    return {
        'valid': not issuer_flag and not suggestion,
        'syntax_ok': True,
        'normalized': cleaned,
        'suggestion': suggestion,
        'is_issuer': issuer_flag,
        'message': msg,
    }


def gstin_checksum_valid(gstin: str) -> bool:
    if len(gstin) != 15:
        return False
    factor = 2
    total = 0
    for ch in reversed(gstin[:14]):
        try:
            code_point = GST_CHARS.index(ch)
        except ValueError:
            return False
        addend = factor * code_point
        factor = 1 if factor == 2 else 2
        addend = (addend // 36) + (addend % 36)
        total += addend
    remainder = total % 36
    check_code = (36 - remainder) % 36
    return gstin[14] == GST_CHARS[check_code]


def validate_gstin(raw: str, address_state: str = '') -> Dict[str, Any]:
    candidate = re.sub(r'[^A-Za-z0-9]', '', (raw or '')).upper()
    if not candidate:
        return {'valid': False, 'normalized': '', 'message': 'Empty GSTIN'}
    if not GSTIN_REGEX.match(candidate):
        return {'valid': False, 'normalized': candidate, 'message': 'GSTIN does not match 15-character format'}
    state_code = candidate[:2]
    state_name = GST_STATE_CODES.get(state_code, '')
    if not state_name:
        return {'valid': False, 'normalized': candidate, 'message': f'Unknown GST state code {state_code}'}
    if not gstin_checksum_valid(candidate):
        return {'valid': False, 'normalized': candidate, 'message': 'GSTIN checksum digit invalid'}
    if address_state and state_name.lower() not in address_state.lower() and address_state.lower() not in state_name.lower():
        return {
            'valid': False,
            'normalized': candidate,
            'state': state_name,
            'message': f'GST state ({state_name}) differs from address state ({address_state})',
        }
    return {'valid': True, 'normalized': candidate, 'state': state_name, 'pan': candidate[2:12], 'message': f'Valid GSTIN ({state_name})'}


def validate_pan(raw: str) -> Dict[str, Any]:
    val = re.sub(r'[^A-Za-z0-9]', '', (raw or '')).upper()
    ok = bool(PAN_REGEX.match(val))
    return {'valid': ok, 'normalized': val, 'message': 'Valid PAN' if ok else 'Invalid PAN format'}


def validate_pincode(raw: str) -> Dict[str, Any]:
    digits = re.sub(r'\D', '', repair_ocr_digits(raw or ''))
    ok = bool(PINCODE_REGEX.match(digits))
    return {'valid': ok, 'normalized': digits, 'message': 'Valid 6-digit pincode' if ok else 'Invalid pincode'}


def normalize_website(raw: str) -> Dict[str, Any]:
    val = (raw or '').strip().rstrip('.,;')
    if not val:
        return {'valid': False, 'normalized': '', 'message': 'Empty URL'}
    if not re.match(r'^https?://', val, re.I):
        val = 'https://' + val
    ok = bool(re.match(r'^https?://[A-Za-z0-9.\-]+\.[A-Za-z]{2,}(/.*)?$', val))
    return {'valid': ok, 'normalized': val.lower() if ok else val, 'message': 'Valid URL' if ok else 'Invalid URL'}


def normalize_company_name(raw: str) -> str:
    val = re.sub(r'\s+', ' ', (raw or '')).strip()
    val = re.sub(r'\bPvt\.?\s*Ltd\.?\b', 'Private Limited', val, flags=re.I)
    return val


def deduplicate_addresses(raw_addresses: List[str]) -> List[Dict[str, Any]]:
    """Keep every distinct address as its own entry; never merge two different addresses into one."""
    seen: List[str] = []
    result: List[Dict[str, Any]] = []
    for raw in raw_addresses:
        cleaned = re.sub(r'\s+', ' ', (raw or '')).strip(' ,;')
        if len(cleaned) < 8:
            continue
        fingerprint = re.sub(r'[^a-z0-9]', '', cleaned.lower())
        if any(fingerprint == s or (len(fingerprint) > 20 and (fingerprint in s or s in fingerprint)) for s in seen):
            continue
        seen.append(fingerprint)
        pin_match = re.search(r'\b([1-9][0-9]{5})\b', cleaned)
        result.append({
            'full': cleaned,
            'pincode': pin_match.group(1) if pin_match else '',
            'is_primary': len(result) == 0,
            'label': 'Primary Address' if len(result) == 0 else f'Additional Address #{len(result) + 1}',
        })
    return result


def compute_field_confidence(
    base_ocr_conf: float,
    source: str,
    evidence_verified: bool,
    validator_status: str,
    engine_agreement: bool = True,
) -> float:
    """Deterministic, reproducible confidence score (never inflated arbitrarily)."""
    score = base_ocr_conf
    if source == 'qr':
        score = max(score, 0.96)
    elif source == 'human':
        return 1.0
    elif source == 'pdf_text':
        score = min(0.95, max(score, 0.88))
    elif source == 'notes':
        score = min(0.90, max(score, 0.78))
    elif source == 'voice':
        score = min(0.86, max(score, 0.72))
    if not evidence_verified:
        score *= 0.65
    if not engine_agreement:
        score *= 0.85
    if validator_status == 'fail':
        score = min(score, 0.45)
    elif validator_status == 'warn':
        score = min(score, 0.82)
    return round(max(0.0, min(0.99, score)), 3)


def compute_lead_status_and_confidence(fields: List[Dict[str, Any]]) -> Tuple[float, str]:
    """Weighted average over required fields (company, contact, phone, email)."""
    required = {'company_name', 'contact_person_name', 'primary_phone', 'primary_email'}
    req_scores = [f['confidence'] for f in fields if f.get('field_name') in required and f.get('value')]
    all_scores = [f['confidence'] for f in fields if f.get('value')]
    if not all_scores:
        return 0.0, 'NEEDS_REVIEW'
    overall = round(sum(req_scores) / len(req_scores), 3) if req_scores else round(sum(all_scores) / len(all_scores), 3)
    has_fail = any(f.get('validator_status') == 'fail' for f in fields)
    has_low = any(f.get('confidence', 0) < 0.95 for f in fields if f.get('field_name') in required and f.get('value'))
    has_contact = any(f.get('field_name') in ('primary_phone', 'primary_email') and f.get('value') for f in fields)
    if overall >= 0.95 and not has_fail and not has_low and has_contact:
        return overall, 'EXTRACTED_VERIFIED'
    return overall, 'NEEDS_REVIEW'
