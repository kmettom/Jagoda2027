<!--
  Page background with an animated film-grain texture.

  - Sent straight to <body> (Teleport) so it stays fixed to the screen: the
    site's smooth-scroll wrapper moves the content with a CSS transform, which
    would otherwise make a "fixed" layer scroll along with the page.
  - z-index -1 puts it under all page content. The page itself must stay
    transparent, so this layer also paints the page colour.
  - The texture itself is the shared .grain-layer class in global.scss
    (opacity: --grain-opacity).
-->
<template>
  <Teleport to="body">
    <div class="grain-background" aria-hidden="true">
      <div class="grain-layer" />
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.grain-background {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  contain: strict;
  background-color: var(--surface-page-default);
}
</style>
