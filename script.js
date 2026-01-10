function colorizeSlashes() {
   const elements = document.querySelectorAll(".about__subheader");

   elements.forEach((element) => {
      const text = element.textContent;
      const parts = text.split("//");

      element.innerHTML = "";

      parts.forEach((part, index) => {
         const span = document.createElement("span");
         span.textContent = part;
         span.style.color = "var(--c-orange)";
         element.appendChild(span);

         if (index < parts.length - 1) {
            const slash = document.createElement("span");
            slash.textContent = "//";
            slash.style.color = "var(--c-cyan)";
            element.appendChild(slash);
         }
      });
   });
}

colorizeSlashes();
