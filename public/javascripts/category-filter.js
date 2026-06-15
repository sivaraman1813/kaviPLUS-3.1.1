
/**
 * KAVI+ Premium Searchable Dropdown - V7 (Compact Size)
 * Scaled down version for a cleaner, more integrated look.
 */
(function () {
    window.initCategorySearch = function () {
        const selects = document.querySelectorAll('select[id^="categoriesimages"]');
        selects.forEach(select => createCustomDropdown(select));
    };

    function createCustomDropdown(select) {
        if (select.getAttribute('data-custom-added') === 'true') return;
        select.setAttribute('data-custom-added', 'true');

        const originalOptions = Array.from(select.options).map(opt => ({
            value: opt.value,
            text: opt.text
        }));

        select.style.display = 'none';

        const container = document.createElement('div');
        container.className = 'custom-select-container';
        // Reduced width
        container.style.cssText = 'position:relative; width:300px; margin: 15px auto; font-family: Arial, sans-serif; text-align: left;';

        const trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';
        // Reduced font size
        trigger.innerHTML = '<span style="font-size: 18px; font-weight: bold;">Select Category</span><i style="font-style: normal; margin-left: 10px; font-size: 14px; opacity: 0.7;">▼</i>';
        trigger.style.cssText = 'padding: 10px 15px; background: #eeeeee; border: 3px solid #000000; border-radius: 10px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; color: #000000; box-shadow: 0 3px 6px rgba(0,0,0,0.1);';

        const menu = document.createElement('div');
        menu.className = 'custom-select-menu';
        menu.style.cssText = 'position:absolute; top:110%; left:0; width:100%; background:#ffffff; border:2px solid #000000; border-radius:10px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index: 10000; display:none; flex-direction:column; overflow:hidden;';

        const searchBox = document.createElement('div');
        searchBox.style.padding = '10px';
        searchBox.style.background = '#333333';
        searchBox.style.borderBottom = '1px solid #000';

        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = '🔍 Search category...';
        // Smaller search input
        searchInput.style.cssText = 'width:100%; padding:8px 12px; border:none; border-radius:6px; outline:none; font-size: 16px; box-sizing:border-box; background: #fff; color: #000;';

        searchBox.appendChild(searchInput);
        menu.appendChild(searchBox);

        const list = document.createElement('div');
        list.className = 'custom-select-list';
        list.style.cssText = 'max-height: 250px; overflow-y: auto;';

        function populateList(filter = '') {
            list.innerHTML = '';
            let count = 0;
            originalOptions.forEach(opt => {
                if (opt.value === 'SELECT') return;

                if (opt.text.toLowerCase().includes(filter.toLowerCase()) || filter === '') {
                    const item = document.createElement('div');
                    item.textContent = opt.text;
                    // Smaller item font
                    item.style.cssText = 'padding: 10px 18px; cursor: pointer; border-bottom: 1px solid #eee; font-size: 17px; color: #000000; font-weight: 600;';

                    item.onmouseover = () => {
                        item.style.background = '#888888';
                        item.style.color = '#fff';
                    };
                    item.onmouseout = () => {
                        item.style.background = 'transparent';
                        item.style.color = '#000';
                    };

                    item.onclick = () => {
                        select.value = opt.value;
                        trigger.querySelector('span').textContent = opt.text;
                        menu.style.display = 'none';
                        const event = new Event('change', { bubbles: true });
                        select.dispatchEvent(event);
                    };

                    list.appendChild(item);
                    count++;
                }
            });
            if (count === 0) {
                list.innerHTML = '<div style="padding:15px; color:#999; font-size: 16px; text-align:center;">No results</div>';
            }
        }

        menu.appendChild(list);
        container.appendChild(trigger);
        container.appendChild(menu);
        select.parentNode.insertBefore(container, select);

        trigger.onclick = (e) => {
            e.stopPropagation();
            const isOpen = menu.style.display === 'flex';
            document.querySelectorAll('.custom-select-menu').forEach(m => m.style.display = 'none');
            menu.style.display = isOpen ? 'none' : 'flex';
            if (!isOpen) {
                populateList();
                searchInput.value = '';
                setTimeout(() => searchInput.focus(), 50);
            }
        };

        searchInput.oninput = (e) => populateList(e.target.value);
        document.onclick = () => menu.style.display = 'none';
        menu.onclick = (e) => e.stopPropagation();

        populateList();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initCategorySearch);
    } else {
        setTimeout(window.initCategorySearch, 200);
    }
})();
