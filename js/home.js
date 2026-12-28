/* Featured cards: mirror the canonical Projects and Services tabs.
   Edit the card once in its original tab; set data-featured-cards on Home
   to choose the cards and their display order. No network request required. */
(() => {
    document.querySelectorAll('[data-featured-from][data-featured-cards]').forEach(grid => {
        const source = document.getElementById(grid.dataset.featuredFrom);

        if (!source) return;

        const cards = new Map(
            [...source.querySelectorAll('article[data-card-id]')]
                .map(card => [card.dataset.cardId, card])
        );

        const selected = [...new Set(grid.dataset.featuredCards.trim().split(/\s+/).filter(Boolean))];
        const fragment = document.createDocumentFragment();

        selected.forEach(id => {
            const card = cards.get(id);
            if (!card) {
                console.warn('Featured card not found:', id);
                return;
            }
            fragment.append(card.cloneNode(true));
        });

        grid.replaceChildren(fragment);
    });
})();

/* Allocate enough shared service rows for each list, including any
   extra deliverables added in the future. Run after Home cards are cloned. */
document.querySelectorAll('.service-grid').forEach(grid => {
    const count = Math.max(1, ...[...grid.querySelectorAll('.service-tile')]
        .map(card => card.querySelectorAll('.deliverables > li').length));
    grid.style.setProperty('--service-row-count', String(3 + count));
});

/* Hash-based navigation with direct links, section jumps and browser history. */
(() => {
    const views = [...document.querySelectorAll('.view')];
    const links = [...document.querySelectorAll('.site-nav [data-view]')];
    if (!views.length) return;

    function showView() {
        const requested = location.hash.slice(1);
        // Keep the keyboard-accessible skip link functional without changing tabs.
        if (requested === 'main') return;
        const target = document.getElementById(requested);
        const parentView = target?.closest('.view');
        const active = parentView?.id || 'home';

        views.forEach(view => {
            view.hidden = view.id !== active;
        });
        links.forEach(link => {
            if (link.dataset.view === active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });

        const title = active.charAt(0).toUpperCase() + active.slice(1);
        document.title = `Shaomeng Sun | ${active === 'home' ? 'Data & Strategy Portfolio' : title}`;
        if (target && target !== parentView && parentView) {
            target.scrollIntoView({
                block: 'start',
                behavior: 'instant'
            });
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'instant'
            });
        }
    }

    window.addEventListener('hashchange', showView);
    showView();
})();
