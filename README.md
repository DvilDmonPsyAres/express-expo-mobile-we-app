# express-expo-mobile-we-app

      /*
      // Obtener datos del usuario desde el backend
      async function loadUserData() {
        try {
          const res = await fetch("/api/userdata"); // ruta protegida
          if (!res.ok) throw new Error("Error cargando usuario");
          const data = await res.json();

          document.getElementById("username").textContent = data.user.username;
          document.getElementById("email").textContent = data.user.email;
          if (data.user.profilePic) {
            document.getElementById("profilePic").src = data.user.profilePic;
          }
        } catch (err) {
          console.error(err);
          window.location.href = "/login"; // si falla, redirige
        }
      }

    // Cargar noticias desde backend
    async function loadNews() {
      try {
        const res = await fetch('/api/news'); // ruta administrable
        if (!res.ok) throw new Error("Error cargando noticias");
        const news = await res.json();
        const newsList = document.getElementById("newsList");
        newsList.innerHTML = news.map(n => `<li>${n.title}</li>`).join("");
      } catch(err) {
        console.error(err);
      }
    }

    // Guardar diario
    document.getElementById("saveDiaryBtn").addEventListener("click", async () => {
      const text = document.getElementById("diaryText").value;
      try {
        const res = await fetch('/api/diary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        });
        if (!res.ok) throw new Error("Error guardando diario");
        alert("Diario guardado!");
      } catch(err) {
        console.error(err);
      }
    });

    // Aplicar test
    document.getElementById("applyTestBtn").addEventListener("click", async () => {
      const test = document.getElementById("testSelect").value;
      try {
        const res = await fetch('/api/tests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ test })
        });
        if (!res.ok) throw new Error("Error aplicando test");
        alert("Test aplicado a los clientes!");
      } catch(err) {
        console.error(err);
      }
    });

    //Inicialización
    loadUserData();
    loadNews();

\*/
