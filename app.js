const app = document.getElementById('app');

function renderForm() {
    app.innerHTML = `
        <div class="card fade-in">
            <div class="form-header">
                <h2>Fill in the given field and hit <strong>generate button</strong> to generate a link for user.</h2>
            </div>
            
            <div class="form-group">
                <label>User name</label>
                <input type="text" id="userName" placeholder="User Name...">
            </div>
            
            <div class="form-group">
                <label>Amount</label>
                <input type="number" id="amount" placeholder="********">
            </div>
            
            <div class="form-group">
                <label>UPI ID</label>
                <input type="text" id="upiId" placeholder="********">
            </div>
            
            <div class="form-group">
                <label>Link 1</label>
                <div class="input-with-copy">
                    <input type="text" id="linkLatest" readonly>
                    <button type="button" class="copy-btn" onclick="copyToClipboard('linkLatest')">
                        <svg viewBox="0 0 24 24" fill="none" class="copy-icon"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    </button>
                </div>
            </div>
            
            <div class="form-group">
                <label>Link 2</label>
                <div class="input-with-copy">
                    <input type="text" id="link1" readonly>
                    <button type="button" class="copy-btn" onclick="copyToClipboard('link1')">
                        <svg viewBox="0 0 24 24" fill="none" class="copy-icon"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    </button>
                </div>
            </div>
            
            <div class="form-group">
                <label>Link 3</label>
                <div class="input-with-copy">
                    <input type="text" id="link" readonly>
                    <button type="button" class="copy-btn" onclick="copyToClipboard('link')">
                        <svg viewBox="0 0 24 24" fill="none" class="copy-icon"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    </button>
                </div>
            </div>
            
            <div class="form-group">
                <label>Secure Tracking Link</label>
                <div class="input-with-copy">
                    <input type="text" id="mainLink" readonly>
                    <button type="button" class="copy-btn" onclick="copyToClipboard('mainLink')">
                        <svg viewBox="0 0 24 24" fill="none" class="copy-icon"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    </button>
                </div>
            </div>
            
            <div class="form-actions">
                <button type="button" class="btn btn-primary" onclick="generateLink()">Generate Link</button>
                <button type="button" class="btn btn-primary" onclick="resetForm()">Logout</button>
            </div>
        </div>
    `;
}

function renderPayment(data) {
    app.innerHTML = `
        <div class="card payment-card fade-in">
            <div class="step-header">
                <h3>Step 1 : Copy Payment Details</h3>
            </div>
            
            <div class="payment-details">
                <div class="detail-row">
                    <div class="detail-info">
                        <span class="detail-label">Merchant / App</span>
                        <strong class="detail-value" id="dispName">${escapeHtml(data.n)}</strong>
                    </div>
                    <button class="copy-badge" onclick="copyText('${escapeJS(data.n)}')">Copy</button>
                </div>
                
                <div class="detail-row">
                    <div class="detail-info">
                        <span class="detail-label">Amount</span>
                        <strong class="detail-value" id="dispAmount">₹${escapeHtml(data.a)}</strong>
                    </div>
                    <button class="copy-badge" onclick="copyText('${escapeJS(data.a)}')">Copy</button>
                </div>
                
                <div class="detail-row">
                    <div class="detail-info">
                        <span class="detail-label">UPI ID</span>
                        <strong class="detail-value" id="dispUpi">${escapeHtml(data.u)}</strong>
                    </div>
                    <button class="copy-badge" onclick="copyText('${escapeJS(data.u)}')">Copy</button>
                </div>
                
                <div class="qr-container">
                    <div id="qrcode"></div>
                </div>
                
                <div class="trust-badges">
                    <span class="trust-badge"><span class="check">✔</span> Secure Payment</span>
                    <span class="trust-badge"><span class="check">✔</span> Verified Merchant</span>
                </div>
            </div>
            
            <div class="step-header">
                <h3>Step 2 : Complete Payment Using Any UPI App</h3>
            </div>
            
            <div class="warning-box">
                <span class="warning-icon">⚠️</span>
                <p>Do not use old payment details. Always complete payment immediately.</p>
            </div>
            
            <div class="step-header">
                <h3>Step 3 : Enter UTR / Reference Number</h3>
            </div>
            
            <div class="utr-form">
                <input type="text" id="utr" placeholder="UTR must be exactly 12 digits..." maxlength="12" oninput="this.value = this.value.replace(/[^0-9]/g, '')">
                <button type="button" class="btn btn-primary utr-submit-btn" onclick="submitUTR()">Submit UTR</button>
            </div>
        </div>
        
        <div id="toast" class="toast">Copied to clipboard</div>
    `;

    // Generate QR Code
    // UPI intent format: upi://pay?pa=UPI_ID&pn=NAME&am=AMOUNT&cu=INR
    const upiString = `upi://pay?pa=${encodeURIComponent(data.u)}&pn=${encodeURIComponent(data.n)}&am=${encodeURIComponent(data.a)}&cu=INR`;

    setTimeout(() => {
        const qrContainer = document.getElementById('qrcode');
        if (qrContainer) {
            qrContainer.innerHTML = '';
            new QRCode(qrContainer, {
                text: upiString,
                width: 200,
                height: 200,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        }
    }, 100);
}

// Escaping functions to prevent XSS
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function escapeJS(unsafe) {
    if (!unsafe) return '';
    return unsafe.toString().replace(/['"\\]/g, '\\$&');
}

function generateLink() {
    const name = document.getElementById('userName').value;
    const amount = document.getElementById('amount').value;
    const upi = document.getElementById('upiId').value;

    if (!name || !amount || !upi) {
        showToast('Please fill all fields');
        return;
    }

    const dataObj = { n: name, a: amount, u: upi };
    const base64Data = btoa(unescape(encodeURIComponent(JSON.stringify(dataObj))));

    const baseUrl = window.location.origin + window.location.pathname;

    // Link Pattern 1: Standard query parameter
    const linkLatest = `${baseUrl}?data=${base64Data}`;

    // Link Pattern 2: Clean Hash based URL
    const link1 = `${baseUrl}#${base64Data}`;

    // Link Pattern 3: Alternate professional parameter
    const link = `${baseUrl}?pay=${base64Data}`;

    // Link Pattern 4: Secure looking tracking format
    const randomSid = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
    const mainLink = `${baseUrl}?sid=${randomSid}&data=${base64Data}`;

    document.getElementById('linkLatest').value = linkLatest;
    document.getElementById('link1').value = link1;
    document.getElementById('link').value = link;
    document.getElementById('mainLink').value = mainLink;

    showToast('Links generated successfully!');
}

function resetForm() {
    document.getElementById('userName').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('upiId').value = '';
    document.getElementById('linkLatest').value = '';
    document.getElementById('link1').value = '';
    document.getElementById('link').value = '';
    document.getElementById('mainLink').value = '';
}

function copyToClipboard(elementId) {
    const el = document.getElementById(elementId);
    if (!el || !el.value) return;

    navigator.clipboard.writeText(el.value).then(() => {
        showToast('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

function copyText(text) {
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

function submitUTR() {
    const utrInput = document.getElementById('utr');
    const utrValue = utrInput.value.trim();

    if (utrValue.length !== 12) {
        showToast('❌ UTR / Reference Number must be exactly 12 digits');
        return;
    }

    if (!/^\d+$/.test(utrValue)) {
        showToast('❌ UTR must contain only numbers');
        return;
    }

    // Simulate API call and success
    utrInput.disabled = true;
    const btn = document.querySelector('.utr-submit-btn');
    const originalText = btn.innerText;
    btn.innerText = 'Submitting...';
    btn.disabled = true;

    setTimeout(() => {
        showToast('✅ Payment Details Submitted Successfully!');
        btn.innerText = 'Submitted';
        btn.style.backgroundColor = 'var(--success)';
        // Keep it disabled to prevent double submission
    }, 1500);
}

let toastTimeout;
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.className = 'toast show';

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.className = toast.className.replace('show', '');
    }, 3000);
}

function renderPaymentStyle1(data) {
    app.innerHTML = `
        <div class="style1-container fade-in">
            <div class="style1-box">
                <div class="style1-header">Step1: Copy Amount and Bank Account information</div>
                <div class="style1-content">
                    <div class="style1-row">
                        <span class="style1-label">Amount</span>
                        <div class="style1-val-action">
                            <span class="style1-val text-brand">₹${escapeHtml(data.a)}</span>
                            <button class="style1-copy" onclick="copyText('${escapeJS(data.a)}')">copy</button>
                        </div>
                    </div>
                    <div class="style1-row">
                        <span class="style1-label">Name</span>
                        <div class="style1-val-action">
                            <span class="style1-val text-brand">${escapeHtml(data.n)}</span>
                            <button class="style1-copy" onclick="copyText('${escapeJS(data.n)}')">copy</button>
                        </div>
                    </div>
                    <div class="style1-row">
                        <span class="style1-label">VPA/UPI</span>
                        <div class="style1-val-action">
                            <span class="style1-val text-brand">${escapeHtml(data.u)}</span>
                            <button class="style1-copy" onclick="copyText('${escapeJS(data.u)}')">copy</button>
                        </div>
                    </div>
                    <div class="style1-row">
                        <span class="style1-label">Expiry Time</span>
                        <span class="style1-val text-brand">2026-11-21 22:05:39</span>
                    </div>
                </div>
            </div>

            <div class="style1-box">
                <div class="style1-header">Step2:Transfer and don't modify this amount to us.</div>
                <div class="style1-content">
                    <div class="style1-warning">
                        <span style="color:#f57c00;margin-right:4px;">⚠️</span>Please record your reference No. {Ref No.} after payment
                    </div>
                </div>
            </div>

            <div class="style1-box">
                <div class="style1-header">Step3:Please enter Ref No. to complete the recharge</div>
                <div class="style1-content">
                    <div class="style1-warning">
                        <span style="color:#f57c00;margin-right:4px;">⚠️</span>Be sure to return to this page to fill the UTR numbers after you have completed you payment
                    </div>
                    <input type="text" id="utr" class="style1-input" placeholder="UTR (UPI Ref.ID) must be 12 digits" maxlength="12" oninput="this.value = this.value.replace(/[^0-9]/g, '')">
                </div>
            </div>

            <button type="button" class="style1-btn utr-submit-btn" onclick="submitUTR()">Submit UTR</button>
        </div>
        <div id="toast" class="toast">Copied to clipboard</div>
    `;
}

function renderPaymentStyle2(data) {
    const phonePeIcon = `<svg viewBox="0 0 680 680" style="height:30px; width:30px;"><circle cx="339.53" cy="339.53" fill="#5f259f" r="339.46"/><path d="m493.6 250.94c0-13.27-11.38-24.65-24.65-24.65h-45.51l-104.3-119.47c-9.48-11.38-24.65-15.17-39.82-11.38l-36.03 11.38c-5.69 1.9-7.59 9.48-3.79 13.27l113.78 108.1h-172.59c-5.69 0-9.48 3.79-9.48 9.48v18.96c0 13.27 11.38 24.65 24.65 24.65h26.55v91.03c0 68.27 36.03 108.1 96.72 108.1 18.96 0 34.14-1.9 53.1-9.48v60.69c0 17.07 13.27 30.34 30.34 30.34h26.55c5.69 0 11.38-5.69 11.38-11.38v-271.19h43.62c5.69 0 9.48-3.79 9.48-9.48zm-121.37 163.09c-11.38 5.69-26.55 7.59-37.93 7.59-30.34 0-45.51-15.17-45.51-49.31v-91.03h83.44z" fill="#fff"/></svg>`;
    const gPayIcon = `<svg viewBox="0 0 24 24" style="height:22px; width:22px; vertical-align:middle; margin-right:4px;"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`;
    const paytmIcon = `<svg viewBox="0 0 100 40" style="height:25px;"><text x="0" y="30" fill="#002970" style="font-weight:900; font-size:28px; font-style:italic;">pay</text><text x="48" y="30" fill="#00baf2" style="font-weight:900; font-size:28px; font-style:italic;">tm</text></svg>`;
    const upiIcon = `<svg viewBox="0 0 120 45" style="height:25px;"><text x="0" y="32" fill="#757575" style="font-weight:900; font-size:32px; font-style:italic;">UPI</text><path d="M75 10l10 10-10 10M90 10l10 10-10 10" stroke="#4caf50" stroke-width="4" fill="none"/></svg>`;

    app.innerHTML = `
        <div class="style2-container fade-in">
            <div class="style2-label">Amount payable</div>
            
            <div class="style2-input-row" style="margin-bottom: 0;">
                <span class="style2-val" style="color:#0d47a1; font-weight:700;">₹${escapeHtml(data.a)}</span>
                <button class="style2-copy" onclick="copyText('${escapeJS(data.a)}')">copy</button>
            </div>
            <div class="style2-input-row" style="background:#f9f9f9;">
                <span class="style2-val" style="color: #757575; font-weight: 500; font-size: 0.95rem;">${escapeHtml(data.u)}</span>
                <button class="style2-copy" onclick="copyText('${escapeJS(data.u)}')">copy</button>
            </div>
            
            <div class="style2-label" style="margin-top:1.5rem; color: #757575;">Select payment method</div>
            <div class="style2-methods">
                <label class="style2-method method-selected" onclick="selectMethod(this)">
                    <input type="radio" name="method" checked style="display:none;">
                    <div class="style2-radio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px; color:white;"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                    <div class="style2-method-icon">${phonePeIcon}</div>
                    <span class="style2-method-name" style="color:#5f259f; font-weight:500;">PhonePe</span>
                </label>
                <label class="style2-method" onclick="selectMethod(this)">
                    <input type="radio" name="method" style="display:none;">
                    <div class="style2-radio"></div>
                    <div class="style2-method-icon">
                         ${gPayIcon}<span style="color:#757575; font-weight:500; font-size:1.2rem;">Pay</span>
                    </div>
                </label>
                <label class="style2-method" onclick="selectMethod(this)">
                    <input type="radio" name="method" style="display:none;">
                    <div class="style2-radio"></div>
                    <div class="style2-method-icon">${paytmIcon}</div>
                </label>
                <label class="style2-method" onclick="selectMethod(this)">
                    <input type="radio" name="method" style="display:none;">
                    <div class="style2-radio"></div>
                    <div class="style2-method-icon">${upiIcon}</div>
                </label>
            </div>

            <button type="button" class="style2-pay-btn" style="background:#42a5f5;">Pay ₹${escapeHtml(data.a)}</button>

            <div class="style2-label" style="margin-top:2rem;">Input utr to finish the payment</div>
            
            <div class="style2-warning">
                <div class="warning-triangle">!</div>
                <div class="warning-text-content">Be sure to return to this page to fill the UTR numbers after you have completed your payment</div>
            </div>

            <input type="text" id="utr" class="style2-input" placeholder="UTR (UPI Ref.ID) must be 12 digits" maxlength="12" oninput="this.value = this.value.replace(/[^0-9]/g, '')">
            
            <button type="button" class="style2-btn utr-submit-btn" onclick="submitUTR()" style="background-color: #42a5f5;">Submit UTR</button>

            <div class="style2-footer">
                <div class="style2-footer-icons" style="display:flex; justify-content:center; gap:15px; align-items:center; opacity:0.8;">
                     ${phonePeIcon.replace('30px', '20px').replace('30px', '20px')}
                     <div style="transform:scale(0.8)">${gPayIcon}</div>
                     <div style="transform:scale(0.7)">${paytmIcon}</div>
                     <div style="transform:scale(0.7)">${upiIcon}</div>
                </div>
                <div class="style2-support">hdfcbankcomplaintacceptance@gmail.com</div>
                <div class="style2-copyright">Copyright 2023.All Rights Reserved</div>
            </div>
        </div>
        <div id="toast" class="toast">Copied to clipboard</div>
    `;
}

function selectMethod(el) {
    document.querySelectorAll('.style2-method').forEach(m => {
        m.classList.remove('method-selected');
        const radio = m.querySelector('.style2-radio');
        radio.innerHTML = '';
        radio.style.backgroundColor = 'transparent';
        radio.style.borderColor = '#bdbdbd';
    });
    el.classList.add('method-selected');
    const radio = el.querySelector('.style2-radio');
    radio.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px; color:white;"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    radio.style.backgroundColor = '#2196f3';
    radio.style.borderColor = '#2196f3';
    el.querySelector('input').checked = true;
}

// Router
function initApp() {
    const urlParams = new URLSearchParams(window.location.search);
    let dataParam = null;
    let renderStyle = 0;

    // Prioritize specific link formats to avoid overlap
    if (window.location.hash && window.location.hash.length > 1) {
        dataParam = window.location.hash.substring(1);
        renderStyle = 1; // Link 2 Style (First Image)
    } else if (urlParams.has('pay')) {
        dataParam = urlParams.get('pay');
        renderStyle = 2; // Link 3 Style (Second Image)
    } else if (urlParams.has('data')) {
        dataParam = urlParams.get('data');
        renderStyle = 0; // Link 1 Style (Default)
    }

    if (dataParam) {
        try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(dataParam))));
            if (renderStyle === 1) {
                renderPaymentStyle1(decoded);
            } else if (renderStyle === 2) {
                renderPaymentStyle2(decoded);
            } else {
                renderPayment(decoded);
            }
        } catch (e) {
            console.error('Invalid data', e);
            renderForm();
        }
    } else {
        renderForm();
    }
}

// Initialize
initApp();
