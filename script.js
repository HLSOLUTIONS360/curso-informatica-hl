// Ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Abre WhatsApp com mensagem personalizada do formulário
function openWhats(e){
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const base = `Olá HL! Sou ${nome}. Tenho interesse no Curso de Informática. `;
  const texto = encodeURIComponent(base + "\n\n" + mensagem);
  const url = `https://wa.me/5518991724314?text=${texto}`;
  window.open(url, '_blank');
  return false;
}
