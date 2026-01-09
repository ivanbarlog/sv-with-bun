<script lang="ts">
    import { resolve } from "$app/paths";
    import { page } from "$app/state";
    import type { Pathname } from "$app/types";

    const isActive = (route: Pathname) => {
        if (page.route.id === "/") {
            return route === "/";
        }
        if (route.length === 1) return false;

        return page.url.pathname.startsWith(route);
    };

    const items: [string, Pathname][] = [
        ["Home", "/"],
        ["Error 1", "/error1"],
        ["Error 2", "/error2"],
    ];
</script>

<ul class="menu-list">
    {#each items as [label, route] (route)}
        <li>
            <a
                href={resolve(route)}
                class={isActive(route) ? "is-active" : undefined}
                >{label}{isActive(route) ? " (active)" : ""}</a
            >
        </li>
    {/each}
</ul>

<style>
    .is-active {
        color: red;
    }
</style>
