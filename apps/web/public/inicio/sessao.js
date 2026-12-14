// Quem já está com a sessão aberta no app vai direto para o painel, sem ver a apresentação.
// O app marca 'conneck.sessao' no aparelho quando há sessão; sem a marca, nada é consultado.
(function () {
  try { if (localStorage.getItem('conneck.sessao') !== '1') return; } catch (e) { return; }
  fetch('/api/auth/eu', { credentials: 'same-origin', headers: { Accept: 'application/json' } })
    .then(function (r) {
      if (r.ok) location.replace('/painel');
      else try { localStorage.removeItem('conneck.sessao'); } catch (e) { /* sem armazenamento */ }
    })
    .catch(function () { /* sem conexão: fica a apresentação */ });
})();
