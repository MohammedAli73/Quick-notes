class Notes {
  constructor() {
    this.emptyNote = (category) => {
      return {
        id: Date.now(),
        date: this.getDate(),
        category: category,
        starred: false,
        pinned: false,
        title: "Untitled",
        content: "Fucccckk",
      };
    };
    this.days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    this.months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
  }
  sort(notes, criteria = "newest") {
    if (criteria === "oldest") {
      return notes.sort((a, b) => a.date.mlscs - b.date.mlscs);
    } else if (criteria === "A to Z") {
      return notes.sort((a, b) => {
        const ta = a.title && typeof a.title === "string" ? a.title : "";
        const tb = b.title && typeof b.title === "string" ? b.title : "";
        return ta.localeCompare(tb);
      });
    } else if (criteria === "Z to A") {
      return notes.sort((a, b) => {
        const ta = a.title && typeof a.title === "string" ? a.title : "";
        const tb = b.title && typeof b.title === "string" ? b.title : "";
        return tb.localeCompare(ta);
      });
    }
    notes.sort((a, b) => b.date.mlscs - a.date.mlscs);
  }
  categorize(notes) {
    const categories = [
      { name: "All", count: notes },
      { name: "Favorite", count: [] },
    ];
    notes.forEach((note) => {
      if (note.starred) {
        categories[1].count.push(note);
      }

      const found = categories.find((cat) => cat.name === note.category);
      if (found) {
        found.count.push(note);
      } else {
        categories.push({ name: note.category, count: [note] });
      }
    });
    return categories;
  }
  getDate() {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      date: now.getDate(),
      day: now.getDay(),
      mlscs: Date.now(),
      hour: now.getHours(),
      minute: now.getMinutes(),
    };
  }
  formatDate(date, abbrev = false) {
    const format = (number) => {
      return number < 10 ? "0" + `${number}` : `${number}`;
    };
    const now = this.getDate();
    const sameYear = now.year === date.year;
    const dayDiff = now.date - date.date;
    const hour = format(date.hour);
    const minute = format(date.minute);
    const dateDay = format(date.date);
    if (abbrev || !sameYear) {
      return `${dateDay}/${format(date.month + 1)}/${date.year}`;
    } else if (sameYear) {
      if (dayDiff === 0) {
        return `Today at ${hour}:${minute}`;
      } else if (dayDiff === 1) {
        return `Yesterday at ${hour}:${minute}`;
      } else if (dayDiff < 7) {
        return `${this.days[date.day]} at ${hour}:${minute}`;
      } else {
        return `${this.months[date.month]} ${dateDay} at ${hour}:${minute}`;
      }
    } else {
      return `${dateDay}/${format(date.month + 1)}/${date.year}`;
    }
  }
  addNote(notes, newOne) {
    return [...notes, newOne];
  }
  updateNote(notes, updatedNote) {
    const newOne = notes.map((n) =>
      n.id === updatedNote.id ? { ...updatedNote, date: this.getDate() } : n
    );

    return newOne;
  }
  deleteNote(notes, id) {
    return notes.filter((note) => note.id !== id);
  }
}

export default Notes;
