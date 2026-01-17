const { createApp } = Vue;

const sampleNotes = [
  {
    id: 1,
    title: 'Welcome note',
    body: 'This is a slim Vue 3 + Pico.css sample app frame.',
    tag: 'intro',
  },
  {
    id: 2,
    title: 'Second note',
    body: 'Try adding new notes with the form on the right.',
    tag: 'demo',
  },
];

createApp({
  data() {
    return {
      appName: 'Appframe Lite',
      theme: 'system',
      notes: [...sampleNotes],
      selectedId: sampleNotes[0].id,
      form: {
        title: '',
        body: '',
        tag: 'general',
      },
    };
  },
  computed: {
    selectedNote() {
      return this.notes.find((note) => note.id === this.selectedId) || null;
    },
  },
  methods: {
    setTheme(value) {
      this.theme = value;
      if (value === 'system') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', value);
      }
    },
    selectNote(noteId) {
      this.selectedId = noteId;
    },
    addNote() {
      const title = this.form.title.trim();
      const body = this.form.body.trim();
      if (!title || !body) {
        return;
      }
      const newNote = {
        id: Date.now(),
        title,
        body,
        tag: this.form.tag || 'general',
      };
      this.notes.unshift(newNote);
      this.selectedId = newNote.id;
      this.form.title = '';
      this.form.body = '';
      this.form.tag = 'general';
    },
    removeNote(noteId) {
      const index = this.notes.findIndex((note) => note.id === noteId);
      if (index === -1) return;
      this.notes.splice(index, 1);
      if (this.selectedId === noteId) {
        this.selectedId = this.notes[0]?.id || null;
      }
    },
  },
  template: `
    <div class="shell">
      <header class="app-header">
        <div>
          <h1>{{ appName }}</h1>
          <p class="subtitle">A tiny Vue 3 app frame powered by Pico.css.</p>
        </div>
        <div class="theme-toggle">
          <label for="theme">Theme</label>
          <select id="theme" v-model="theme" @change="setTheme(theme)">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </header>

      <section class="content">
        <aside class="panel">
          <div class="panel-header">
            <h2>Notes</h2>
            <span class="pill">{{ notes.length }}</span>
          </div>
          <div class="note-list">
            <button
              v-for="note in notes"
              :key="note.id"
              class="note-card"
              :class="{ active: note.id === selectedId }"
              @click="selectNote(note.id)"
            >
              <strong>{{ note.title }}</strong>
              <small>{{ note.tag }}</small>
            </button>
          </div>
        </aside>

        <main class="panel">
          <div class="panel-header">
            <h2>Preview</h2>
            <button
              v-if="selectedNote"
              class="outline secondary"
              @click="removeNote(selectedNote.id)"
            >
              Delete
            </button>
          </div>
          <div class="note-preview" v-if="selectedNote">
            <h3>{{ selectedNote.title }}</h3>
            <p>{{ selectedNote.body }}</p>
            <div class="note-meta">
              <span>Tag: {{ selectedNote.tag }}</span>
            </div>
          </div>
          <p v-else class="empty">No notes yet. Add one to get started.</p>
        </main>

        <aside class="panel">
          <div class="panel-header">
            <h2>Add note</h2>
          </div>
          <form @submit.prevent="addNote" class="note-form">
            <label>
              Title
              <input v-model="form.title" type="text" placeholder="A short title" />
            </label>
            <label>
              Body
              <textarea v-model="form.body" rows="5" placeholder="A few sentences..."></textarea>
            </label>
            <label>
              Tag
              <select v-model="form.tag">
                <option value="general">General</option>
                <option value="idea">Idea</option>
                <option value="todo">Todo</option>
              </select>
            </label>
            <button type="submit">Save note</button>
          </form>
        </aside>
      </section>
    </div>
  `,
}).mount('.app');
