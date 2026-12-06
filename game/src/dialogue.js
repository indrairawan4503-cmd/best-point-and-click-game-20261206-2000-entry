// Everything Bu Lastri says. Her lines change with what she remembers: whether
// Dimas knows the order, which beans he picked, and how many times he got it
// wrong. The puzzle is solved from the story — her words are the recipe — never
// by combining everything with everything.

/** Open a dialogue box on the state. */
export function openDialogue(state, speaker, line, choices = null) {
  state.dialogue = { speaker, line };
  state.pendingChoice = choices;
}

/** Close the dialogue box and clear any waiting choice. */
export function closeDialogue(state) {
  state.dialogue = null;
  state.pendingChoice = null;
}

/** Bu Lastri's greeting. She counts visits, and she remembers wrong beans. */
export function lastriGreeting(state) {
  state.memory.visits += 1;
  if (state.won) {
    return 'Resep itu sekarang resepmu juga, Dimas. Jaga baik-baik, ya.';
  }
  if (state.served) {
    return 'Pak RT pasti senang. Kamu sudah seperti anak warung sungguhan.';
  }
  if (state.memory.wrongBeans > 0 && state.beans !== 'robusta') {
    return 'Kamu masih ingat kan? Pak RT maunya robusta, bukan arabika. Jangan sampai salah lagi.';
  }
  if (!state.knowsOrder) {
    state.knowsOrder = true;
    return 'Pagi, Dimas! Pesanan Pak RT: kopi tubruk robusta, gula aren, jangan manis-manis. Biji di rak, gilingan di meja, ceret di kompor.';
  }
  if (state.hasCoffee) {
    return 'Kopinya sudah jadi? Antar ke saya, biar saya yang kasih ke Pak RT.';
  }
  if (state.hasGrounds) {
    return 'Bubuknya sudah wangi. Tinggal seduh di kompor, pakai gelasmu itu.';
  }
  if (state.beans === 'robusta') {
    return 'Robusta, bagus. Sekarang giling di gilingan itu sampai halus.';
  }
  return 'Biji robusta, Dimas. Rak kiri, karung yang tulisannya ROBUSTA.';
}

/** What she says when Dimas picks beans from the shelf. */
export function beansChoiceLine(state) {
  if (!state.knowsOrder) {
    return 'Tanya dulu pesanan Pak RT ke saya, baru ambil biji. Warung ini bukan toko kelontong.';
  }
  return 'Karung mana yang kamu ambil, Dimas?';
}

/** Her reaction to the beans Dimas chose. */
export function beansPickedLine(state, kind) {
  if (kind === 'robusta') {
    return 'Robusta, tepat! Pak RT dari dulu cuma minum itu. Giling sekarang.';
  }
  state.memory.wrongBeans += 1;
  return 'Arabika? Pak RT tidak minum itu, Nak. Balik, ambil robusta — saya ingat kamu salah pilih.';
}

/** Her reaction when Dimas tries to serve the wrong thing. */
export function wrongServeLine(state) {
  state.memory.servedWrong += 1;
  if (state.beans === 'arabica') {
    return 'Itu kopi arabika, Dimas. Pak RT bakal tahu dari baunya. Ambil robusta, giling ulang.';
  }
  return 'Belum jadi kopinya, Nak. Biji, giling, seduh — urutannya begitu.';
}

/** The moment the right coffee is served: she opens the safe. */
export function serveSuccessLine(state) {
  return 'Wangi robusta, gula aren pas… persis pesanan Pak RT! Kamu lulus, Dimas — brankas resep saya buka buat kamu.';
}

/** A line for the win banner, spoken as the safe swings open. */
export function winLine(state) {
  const mistakes = state.memory.wrongBeans + state.memory.servedWrong;
  if (mistakes === 0) {
    return 'Sekali jalan, tanpa salah pilih. Pak RT pasti bangga.';
  }
  return `Sempat salah ${mistakes} kali, tapi kamu belajar. Itu yang penting.`;
}
