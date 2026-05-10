
// تفعيل قائمة الموبايل
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // تغيير الأيقونة من bars إلى times (إغلاق)
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
}

// إغلاق القائمة عند الضغط على أي رابط (للموبايل)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        document.querySelector('#menuToggle i').classList.add('fa-bars');
        document.querySelector('#menuToggle i').classList.remove('fa-times');
    });
});
// 2. تفعيل الأكورديون للأسئلة الشائعة
document.querySelectorAll('.faq-question').forEach(item => {
    item.addEventListener('click', () => {
        const answer = item.nextElementSibling;
        const icon = item.querySelector('i');

        // إغلاق أي سؤال آخر مفتوح
        document.querySelectorAll('.faq-answer').forEach(el => {
            if (el !== answer) {
                el.style.maxHeight = null;
                el.previousElementSibling.querySelector('i').className = 'fas fa-plus';
            }
        });

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            icon.className = 'fas fa-plus';
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.className = 'fas fa-minus';
        }
    });
});

// 3. أنيميشن الظهور عند التمرير (Reveal Animation)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});

// وظيفة المراقبة لإضافة الكلاس الفعال
window.addEventListener('scroll', () => {
    document.querySelectorAll('.card').forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});
const testimonials = [
    {
        text: "تجربة مذهلة، المناهج عملية جداً وساعدتني في الحصول على وظيفتي الأولى كمصممة UI.",
        name: "سارة أحمد",
        role: "مصممة واجهات UI/UX"
    },
    {
        text: "أفضل استثمار قمت به هذا العام. شرح المدربين مبسط جداً حتى للمبتدئين في البرمجة.",
        name: "أحمد علي",
        role: "مطور ويب مبتدئ"
    },
    {
        text: "تحليل البيانات أصبح شغفي بفضل هذه الدورة. التطبيقات العملية كانت هي الفارق.",
        name: "ليلى محمود",
        role: "محللة بيانات"
    },
    {
        text: "مجتمع تعليمي متفاعل ودعم مستمر حتى بعد انتهاء الدورة. أنصح بها بشدة.",
        name: "عمر خالد",
        role: "مطور تطبيقات"
    }
];

function updateTestimonial(index) {
    // تحديث النصوص مع أنيميشن بسيط
    const box = document.getElementById('testimonialBox');
    box.style.opacity = '0';
    
    setTimeout(() => {
        document.getElementById('testimonialText').innerText = `"${testimonials[index].text}"`;
        document.getElementById('testimonialName').innerText = testimonials[index].name;
        document.getElementById('testimonialRole').innerText = testimonials[index].role;
        box.style.opacity = '1';
    }, 300);

    // تحديث شكل الدوائر
    document.querySelectorAll('.avatar-item').forEach((item, i) => {
        if (i === index) item.classList.add('active');
        else item.classList.remove('active');
    });
}

// تشغيل أول رأي تلقائياً عند تحميل الصفحة
window.addEventListener('load', () => updateTestimonial(0));
// تعامل مع نموذج الاشتراك
const subscribeForm = document.getElementById('subscribeForm');
const formMsg = document.getElementById('formMsg');

if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
        e.preventDefault(); // منع الصفحة من إعادة التحميل
        
        // هنا يمكن إضافة كود لإرسال الإيميل للسيرفر
        const email = subscribeForm.querySelector('input').value;
        console.log('Email subscribed:', email);

        // إظهار رسالة نجاح
        formMsg.style.display = 'block';
        subscribeForm.reset(); // مسح البيانات من الحقل

        // إخفاء الرسالة بعد 3 ثوانٍ
        setTimeout(() => {
            formMsg.style.display = 'none';
        }, 3000);
    });
}