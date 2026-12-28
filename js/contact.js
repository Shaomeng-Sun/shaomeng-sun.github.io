/* Web3Forms integration; no paid features or backend required. */
(() => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const type = document.getElementById('inquiry-type');
    const subject = document.getElementById('contact-subject');
    const message = document.getElementById('contact-body');
    const send = document.getElementById('contact-send');
    const status = document.getElementById('contact-status');
    const routes = [...document.querySelectorAll('#contact [data-inquiry]')];

    const defaults = {
        career: 'Career Opportunity',
        project: 'Project & Consulting Inquiry',
        collaboration: 'Professional Collaboration',
        other: 'General Inquiry'
    };

    const prefixes = {
        career: 'Career',
        project: 'Consulting',
        collaboration: 'Collaboration',
        other: 'Other'
    };

    const hints = {
        career: 'Tell me about the opportunity, role, or team...',
        project: 'Tell me about your business challenge, objectives, and expected deliverables...'
    };

    let busy = false;

    function feedback(text, state = '') {
        status.textContent = text;
        status.dataset.state = state;
    }

    function updateType() {
        subject.value = defaults[type.value] || '';

        message.placeholder = hints[type.value] || 'How can I help?';

        routes.forEach(btn =>
            btn.closest('.contact-route').classList.toggle(
                'is-selected',
                btn.dataset.inquiry === type.value
            )
        );

        feedback('');
    }

    type.addEventListener('change', updateType);

    routes.forEach(btn => btn.addEventListener('click', () => {
        if (busy) return;
        type.value = btn.dataset.inquiry;
        updateType();
        document.getElementById('contact-message').scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            block: 'start'
        });
        document.getElementById('contact-email').focus({ preventScroll: true });
    }));

    // Homepage CTAs select the appropriate inquiry, without sending a message.
    document.querySelectorAll('[data-contact-inquiry]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || busy) return;
            event.preventDefault();
            const route = () => {
                type.value = link.dataset.contactInquiry;
                updateType();
                document.getElementById('contact-message').scrollIntoView({
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                    block: 'start'
                });
                document.getElementById('contact-email').focus({ preventScroll: true });
            };
            if (location.hash === '#contact') route();
            else {
                window.addEventListener('hashchange', route, { once: true });
                location.hash = '#contact';
            }
        });
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (busy || !form.reportValidity()) return;
        if (!message.value.trim()) {
            feedback('Please enter a message.', 'error');
            message.focus();
            return;
        }

        const data = Object.fromEntries(new FormData(form));
        if (!data.access_key || data.access_key === 'YOUR_ACCESS_KEY_HERE') {
            feedback('The form is not configured yet. Please contact me by email.', 'error');
            return;
        }
        if (data.botcheck) {
            feedback('Unable to submit. Please contact me by email.', 'error');
            return;
        }

        data.inquiry_type = defaults[type.value];
        data.subject = `[Portfolio - ${prefixes[type.value]}] ${subject.value.trim() || defaults[type.value]}`;
        Object.keys(data).forEach(key => {
            if (data[key] === '') delete data[key];
        });

        busy = true;
        const controls = [...form.querySelectorAll('input,select,textarea,button')];
        const disabled = controls.map(el => el.disabled);
        controls.forEach(el => el.disabled = true);
        send.textContent = 'Sending…';
        feedback('Submitting your message…');
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
            form.reset();
            updateType();
            feedback('Thank you for reaching out! Your message has been submitted successfully.', 'success');
        } catch (error) {
            feedback('Submission could not be confirmed. Your details are still here. Please try again or email me directly.', 'error');
        } finally {
            controls.forEach((el, i) => el.disabled = disabled[i]);
            busy = false;
            send.textContent = 'Send Message →';
        }
    });

    updateType();
    send.disabled = false;
})();
