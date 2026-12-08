(() => {
    const search = document.querySelector('#search');
    const filterButtons = [...document.querySelectorAll('[data-filter]')];
    const steps = [...document.querySelectorAll('.step')];
    const legs = [...document.querySelectorAll('.leg')];
    const resultCount = document.querySelector('#result-count');
    const results = document.querySelector('#results');
    const noResults = document.querySelector('#no-results');
    const queryEcho = document.querySelector('#query-echo');
    const reset = document.querySelector('#reset');
    let activeFilter = 'todos';

    const applyFilters = () => {
        const query = search.value.trim().toLocaleLowerCase('es');
        let visible = 0;
        let visibleLegs = 0;

        legs.forEach((leg) => {
            let visibleInLeg = 0;
            steps.filter((step) => leg.contains(step)).forEach((step) => {
                const matchesQuery = step.dataset.search.toLocaleLowerCase('es').includes(query);
                const matchesFilter = activeFilter === 'todos' || step.dataset.status === activeFilter;
                const show = matchesQuery && matchesFilter;
                step.hidden = !show;
                if (show) {
                    visible += 1;
                    visibleInLeg += 1;
                }
            });
            leg.hidden = visibleInLeg === 0;
            if (visibleInLeg > 0) visibleLegs += 1;
        });

        resultCount.textContent = `${visible} ${visible === 1 ? 'paso visible' : 'pasos visibles'} en ${visibleLegs} ${visibleLegs === 1 ? 'tramo' : 'tramos'}`;
        results.hidden = visible === 0;
        noResults.hidden = visible !== 0;
        queryEcho.textContent = search.value;
    };

    search.addEventListener('input', applyFilters);

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter;
            filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
            applyFilters();
        });
    });

    reset.addEventListener('click', () => {
        search.value = '';
        activeFilter = 'todos';
        filterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === 'todos')));
        applyFilters();
        search.focus();
    });

    document.addEventListener('keydown', (event) => {
        const target = event.target;
        const isTyping = target.matches('input, textarea, select') || target.isContentEditable;
        const slash = event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping;
        const ctrlK = event.ctrlKey && !event.metaKey && !event.altKey && event.key.toLocaleLowerCase() === 'k';
        if (slash || ctrlK) {
            event.preventDefault();
            search.focus();
            search.select();
        }
    });
})();
