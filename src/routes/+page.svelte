<script>
    import { resolve } from "$app/paths";
</script>

<h1>Welcome to SvelteKit for Bun on Lambda</h1>

<ul>
    <li><a href={resolve("/error1")}>Error 1</a></li>
    <li><a href={resolve("/error2")}>Error 2</a></li>
</ul>
