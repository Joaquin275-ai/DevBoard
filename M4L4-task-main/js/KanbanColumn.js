// ============================================================
//  DevBoard — KanbanColumn.js
//  M4L4 · LevelUp Code 2026 — Home Challenge
// ============================================================
//  INSTRUCCIONES:
//  → Descarga este archivo y ponlo en la carpeta de tu proyecto.
//  → Es el único archivo que debes editar para la tarea.
//  → app.js, KanbanCard.js, index.html y style.css no se tocan.
//
//  🎫 TICKET 1 — Leer los atributos de la columna
//  🎫 TICKET 2 — Contar las tarjetas que viven adentro
//  🎫 TICKET 3 — Construir el Shadow DOM con estilos, HTML y slot
// ============================================================
//
//  💡 ANTES DE ARRANCAR — Lee esto:
//
//  KanbanColumn es un componente "contenedor". A diferencia de
//  KanbanCard que solo muestra datos, KanbanColumn también tiene
//  que mostrar los componentes que viven dentro de ella.
//
//  Para eso existe <slot>. Piénsalo como un "hueco reservado"
//  dentro del Shadow DOM — las <kanban-card> que están escritas
//  adentro de <kanban-column> en el HTML se proyectan visualmente
//  en ese hueco sin moverse de lugar en el DOM.
//
//  Ejemplo de cómo se usa en el HTML:
//
//    <kanban-column titulo="Por hacer" color="#58a6ff">
//        <kanban-card titulo="Diseñar login" ...></kanban-card>
//        <kanban-card titulo="Revisar PR"    ...></kanban-card>
//    </kanban-column>
//
//  Dentro del shadowRoot, solo necesitas poner:
//
//    <slot></slot>
//
//  ...en el lugar donde quieres que aparezcan las tarjetas.
//  El navegador hace el resto automáticamente.
// ============================================================


class KanbanColumn extends HTMLElement {

    constructor() {
        // super() conecta esta clase con el motor del navegador.
        super();

        // Crear el árbol DOM privado de la columna.
        this.attachShadow({ mode: "open" });
    }


    // ── Lifecycle hooks (ya implementados ✅) ──────────────────
    //    El patrón es exactamente el mismo que en KanbanCard.
    //    No los modifiques — solo lee cómo funcionan.

    static get observedAttributes() {
        return ["titulo", "color"];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.shadowRoot) {
            this.render();
        }
    }


    // ── render() — aquí está tu trabajo ───────────────────────
    render() {

        // ─────────────────────────────────────────────────────
        // 🎫 TICKET 1 — Leer los atributos de la columna
        // ─────────────────────────────────────────────────────
        // La columna recibe dos atributos desde el HTML:
        //   "titulo" → nombre visible de la columna
        //   "color"  → color del encabezado (en formato hex, ej: "#58a6ff")
        //
        // Usa el mismo patrón que en KanbanCard:
        //   this.getAttribute("nombre") || "valor por defecto"
        //
        //   "titulo" → valor por defecto: "Columna"
        //   "color"  → valor por defecto: "#8b949e"
        //
        // TODO: leer el atributo "titulo" con su valor por defecto
        // TODO: leer el atributo "color" con su valor por defecto


        // ─────────────────────────────────────────────────────
        // 🎫 TICKET 2 — Contar las tarjetas dentro de la columna
        // ─────────────────────────────────────────────────────
        // Necesitamos saber cuántas <kanban-card> hay en esta
        // columna para mostrar el contador en el encabezado.
        //
        // Usa this.querySelectorAll("kanban-card") para obtener
        // todas las tarjetas que viven dentro de este componente.
        // Recuerda que querySelectorAll devuelve una lista, así
        // que necesitas la propiedad .length para obtener el total.
        //
        // Nota: this.querySelectorAll busca en el "light DOM"
        // (el HTML original donde están las <kanban-card>),
        // no dentro del Shadow DOM — por eso funciona correctamente.
        //
        // TODO: usar querySelectorAll para obtener las tarjetas
        // TODO: guardar el total en una variable llamada "total"


        // ─────────────────────────────────────────────────────
        // 🎫 TICKET 3 — Construir el Shadow DOM
        // ─────────────────────────────────────────────────────
        // Asigna a this.shadowRoot.innerHTML el <style> y el HTML
        // de la columna. La estructura que aprobó el diseñador es:
        //
        //   <div class="columna">
        //
        //       <div class="columna-header">
        //           <span class="columna-titulo"> titulo </span>
        //           <span class="columna-contador"> total </span>
        //       </div>
        //
        //       <div class="columna-body">
        //           <slot></slot>   ← aquí aparecen las tarjetas
        //       </div>
        //
        //   </div>
        //
        // Estilos obligatorios dentro del <style>:
        //   .columna-header → border-bottom: 2px solid ${color}
        //   .columna-contador → color: ${color}
        //   (el resto de estilos los decides tú 🎨)
        //
        // TODO: asignar this.shadowRoot.innerHTML con el <style> y el HTML

    }

}

customElements.define("kanban-column", KanbanColumn);