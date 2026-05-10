// قائمة تجريبية بالكتب بناءً على محتوى المشروع
const books = [
    { title: "الرياضيات المتقدمة", category: "educational", img: "https://via.placeholder.com/150", link: "#" },
    { title: "رواية الأمل", category: "novels", img: "https://via.placeholder.com/150", link: "#" },
    { title: "ثق بنفسك", category: "development", img: "https://via.placeholder.com/150", link: "#" },
    { title: "ملخص الفيزياء", category: "educational", img: "https://via.placeholder.com/150", link: "#" },
];

function displayBooks(filter = 'all') {
    const grid = document.getElementById('booksGrid');
    grid.innerHTML = '';

    const filteredBooks = filter === 'all' ? books : books.filter(b => b.category === filter);

    filteredBooks.forEach(book => {
        const card = `
            <div class="book-card">
                <img src="${book.img}" alt="${book.title}">
                <h3>${book.title}</h3>
                <p>${getCategoryName(book.category)}</p>
                <a href="${book.link}" style="color: #3498db; text-decoration: none;">تحميل/قراءة</a>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function getCategoryName(cat) {
    const names = { educational: "تعليمي", novels: "رواية", development: "تنمية بشرية" };
    return names[cat] || cat;
}

function filterBooks(category) {
    displayBooks(category);
}

function scrollToLibrary() {
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
}

// تشغيل العرض الأولي عند تحميل الصفحة
window.onload = () => displayBooks();
