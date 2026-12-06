// ========================================
// DAY 11 - Reusable Sidebar Component
// ========================================

const sidebarContainer = document.querySelector('#app-sidebar');

const currentPage =
    window.location.pathname.split('/').pop() || 'index.html';

const navigationLinks = [
    { name: 'Overview', icon: '▦', page: 'dashboard.html' },
    { name: 'Projects', icon: '▤', page: 'projects.html' },
    { name: 'Task Boards', icon: '☰', page: 'tasks.html' },
    { name: 'Reports', icon: '◷', page: 'reports.html' },
    { name: 'Settings', icon: '⚙', page: 'settings.html' }
];

if (sidebarContainer) {

    sidebarContainer.outerHTML = `

        <aside id="sidebar"
            class="fixed inset-y-0 left-0 z-50 hidden w-64
                   shrink-0 flex-col overflow-y-auto
                   border-r border-peach/10 bg-surface p-6
                   lg:sticky lg:top-0 lg:flex lg:h-screen">

            <!-- Logo -->

            <div class="flex items-center justify-between">

                <a href="./index.html"
                    class="flex items-center gap-2
                           text-2xl font-extrabold">

                    <span class="grid size-9 place-items-center
                                 rounded-xl bg-mauve text-peach">
                        ✦
                    </span>

                    <span>
                        task<span class="text-peach">flow.</span>
                    </span>

                </a>

                <button id="close-sidebar"
                    type="button"
                    aria-label="Close navigation"
                    class="rounded-lg p-2 hover:bg-surface-light
                           lg:hidden">

                    ✕

                </button>

            </div>

            <p class="mt-12 mb-4 text-xs font-bold
                      tracking-widest text-secondary">

                WORKSPACE

            </p>

            <!-- Navigation Links -->

            <nav class="flex flex-col gap-2"
                 aria-label="Workspace navigation">

                ${navigationLinks.map(link => `

                    <a href="./${link.page}"

                        ${currentPage === link.page
                            ? 'aria-current="page"'
                            : ''}

                        class="flex items-center gap-3
                               rounded-xl px-4 py-3 transition

                               ${currentPage === link.page
                                   ? 'bg-violet-dark text-peach font-semibold'
                                   : 'text-secondary hover:bg-surface-light hover:text-peach'}">

                        <span aria-hidden="true">${link.icon}</span>

                        ${link.name}

                    </a>

                `).join('')}

            </nav>

            <!-- Account -->

            <div class="mt-auto border-t border-peach/10 pt-6">

                <div class="flex items-center gap-3">

                    <span class="grid size-10 place-items-center
                                 rounded-full bg-mauve font-bold">
                        TF
                    </span>

                    <div>
                        <p class="font-semibold">TaskFlow User</p>

                        <p class="text-xs text-secondary">
                            Team workspace
                        </p>
                    </div>

                </div>

                <a href="./pricing.html"
                    class="mt-4 block rounded-xl bg-violet-dark/40
                           px-4 py-3 text-peach
                           transition hover:bg-violet-dark">

                    ✦ View plans

                </a>

                <a href="./login.html"
                    class="mt-2 block rounded-xl px-4 py-3
                           text-secondary hover:bg-surface-light
                           hover:text-peach">

                    ↪ Sign in

                </a>

            </div>

        </aside>

        <!-- Mobile Overlay -->

        <div id="sidebar-overlay"
            class="fixed inset-0 z-40 hidden bg-black/60 lg:hidden"
            aria-hidden="true">
        </div>

    `;

}


// ========================================
// Reusable Dashboard Header
// ========================================

const headerContainer = document.querySelector('#app-header');

if (headerContainer) {

    const activePage = navigationLinks.find(
        link => link.page === currentPage
    );

    headerContainer.outerHTML = `

        <header class="sticky top-0 z-30 flex items-center
                       justify-between gap-4 border-b
                       border-peach/10 bg-surface/95
                       px-4 py-4 backdrop-blur-lg sm:px-6">

            <div class="flex items-center gap-3">

                <button id="open-sidebar"
                    type="button"
                    aria-label="Open navigation"
                    aria-controls="sidebar"
                    aria-expanded="false"
                    class="rounded-lg bg-surface-light p-3
                           text-peach hover:bg-violet-dark
                           lg:hidden">

                    ☰

                </button>

                <span class="text-sm text-secondary">

                    Workspace / ${activePage?.name || 'Overview'}

                </span>

            </div>

            <div class="flex items-center gap-3">

                <a href="./index.html"
                    class="hidden text-sm text-secondary
                           hover:text-peach sm:block">

                    Home

                </a>

                <a href="./settings.html"
                    aria-label="Account settings"
                    class="grid size-10 place-items-center
                           rounded-full bg-mauve font-bold
                           hover:bg-violet-dark">

                    TF

                </a>

            </div>

        </header>

    `;

}