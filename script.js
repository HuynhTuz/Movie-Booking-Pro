const NORMAL_PRICE=90000;
const VIP_PRICE=120000;

let selectedSeats=[];
let currentMovie="";
// hien thi thanh pho cu the
let selectedArea = ""; 

function loadAreas() {
    const list = document.getElementById("areaList");
    list.innerHTML = "";
    for (let area in areas) {
        const li = document.createElement("li");
        li.innerText = area;
        li.onclick = function() {
            document.querySelectorAll("#areaList li").forEach(el => el.classList.remove("active-area"));
            this.classList.add("active-area");
            
            selectedArea = area; // Lưu lại tên Thành phố (Ví dụ: "Hà Nội")
            loadCinema(area);
        };
        list.appendChild(li);
    }
}

// Hàm lọc dành riêng cho danh sách phim sắp chiếu
function filterUpcomingMovies() {
    const searchTerm = document.getElementById("searchInputUpcoming").value.toLowerCase();
    const selectedGenre = document.getElementById("genreFilterUpcoming").value;

    const filteredUpcoming = upcomingMovies.filter(movie => {
        const matchesName = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = (selectedGenre === "all" || movie.genre === selectedGenre);
        return matchesName && matchesGenre;
    });

    // Vẽ lại danh sách phim sắp chiếu với kết quả đã lọc
    displayUpcomingMovies(filteredUpcoming);
}
// Cập nhật lại hàm hiển thị để nhận mảng phim (đảm bảo hàm của bạn trông như thế này)
function displayUpcomingMovies(moviesToRender = upcomingMovies) {
    const upcomingList = document.getElementById("upcomingList");
    if (!upcomingList) return;
    upcomingList.innerHTML = "";

    if (moviesToRender.length === 0) {
        upcomingList.innerHTML = "<p style='text-align:center; width:100%'>Không tìm thấy phim sắp chiếu phù hợp</p>";
        return;
    }

    moviesToRender.forEach((m) => {
        upcomingList.innerHTML += `
            <div class="movie">
                <img src="${m.poster}">
                <h3>${m.title}</h3>
                <p style="color:#aaa; font-size:14px">${m.genre}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-book" style="background: #555; cursor: not-allowed; flex: 1;">Sắp ra mắt</button>
                    <button onclick="viewTrailer('${m.trailer}', '${m.title}')" class="btn-book" style="flex: 1; background: #444;">Trailer</button>
                </div>
            </div>
        `;
    });
}


// Cập nhật mảng movies với thể loại (genre)
const movies = [
    {
        title: "Project Hail Mary",
        poster: "images/project hail mary.jpg",
        trailer: "https://www.youtube.com/embed/P0XN3-n-2Lo",
        genre: "Khoa Học Viễn Tưởng, Phiêu Lưu"
    },
    {
        title: "One Battle After Another",
        poster: "images/one battle after another.jpg",
        trailer: "https://www.youtube.com/embed/feOQFKv2Lw4",
        genre: "Hành Động, Hồi hộp, Tâm Lý"
    },
    {
        title: "Crime 101",
        poster: "images/crime 101.jpg",
        trailer: "https://www.youtube.com/embed/f5y-cziwmMw",
        genre: "Hành Động, Hồi hộp, Tâm Lý"
    },
    {
        title: "Hoppers",
        poster: "images/hoppers.jpg",
        trailer: "https://www.youtube.com/embed/PypDSyIRRSs",
        genre: "Hoạt Hình,Gia đình, Hài, Phiêu Lưu"
    },
    {
        title: "Zootopia 2",
        poster: "images/zootopia 2.jpg",
        trailer: "https://www.youtube.com/embed/5AwtptT8X8k",
        genre: "Hoạt Hình,Gia đình, Hài, Phiêu Lưu"
    },
    {
        title: "Avatar Fire And Ash",
        poster: "images/avatar 3.jpg",
        trailer: "https://www.youtube.com/embed/nb_fFj_0rq8",
        genre: "Khoa Học Viễn Tưởng, Phiêu Lưu"
    },
    {
        title: "Scream 7",
        poster: "images/scream 7.jpg",
        trailer: "https://www.youtube.com/embed/UJrghaPJ0RY",
        genre: "Bí ẩn, Kinh Dị"
    },
    {
        title: "Bấu Vật Trời Cho",
        poster: "images/bau vat troi cho.jpg",
        trailer: "https://www.youtube.com/embed/dwfUi9SV5ss",
        genre: " Gia đình, Hài, Tình cảm"
    },
    {
        title: "Nhà Minh Đi Thôi",
        poster: "images/nha minh di thoi.jpg",
        trailer: "https://www.youtube.com/embed/J68ecT0oE-c",
        genre: " Gia đình, Hài, Tình cảm"
    },
    {
        title: "The Mortuary Assistant",
        poster: "images/the mortuary assistant.jpg",
        trailer: "https://www.youtube.com/embed/5p75OPfTzrs",
        genre: " Bí ẩn, Kinh Dị"
    }

];

//Phim sap chieu
const upcomingMovies = [
    {
        title: "Spiderman Brand New Day",
        poster: "images/spiderman brand new day.jpg",
        trailer: "https://www.youtube.com/embed/8TZMtslA3UY",
        genre: "Khoa Học Viễn Tưởng, Phiêu Lưu"
    },
    {
        title: "Avengers Doomsday",
        poster: "images/avengers doomsday.jpg",
        trailer: "https://www.youtube.com/embed/UiMg566PREA",
        genre: "Khoa Học Viễn Tưởng, Phiêu Lưu"
    },
    {
        title: "Angry Birds 3",
        poster: "images/angry birds 3.jpg",
        trailer: "https://www.youtube.com/embed/1QwRNhJ_vTI",
        genre: "Hoạt Hình,Gia đình, Hài, Phiêu Lưu"
    },
    {
        title: "Minions & Monsters",
        poster: "images/minions and monster.jpg",
        trailer: "https://www.youtube.com/embed/ZSdOwt-G49w",
        genre: "Hoạt Hình,Gia đình, Hài, Phiêu Lưu"
    },
    {
        title: "Mortal Kombat 2",
        poster: "images/mortal kombat.jpg",
        trailer: "https://www.youtube.com/embed/b24oG7qCwp4",
        genre: "Hành Động, Hồi hộp, Tâm Lý"
    }
];

// Thêm tham số moviesToRender để có thể lọc được
function displayUpcomingMovies(moviesToRender = upcomingMovies) {
    const upcomingList = document.getElementById("upcomingList");
    if (!upcomingList) return;
    upcomingList.innerHTML = "";

    moviesToRender.forEach((m) => {
        upcomingList.innerHTML += `
            <div class="movie">
                <img src="${m.poster}">
                <h3>${m.title}</h3>
                <p style="color:#aaa; font-size:14px">${m.genre}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-book" style="background: #555; cursor: not-allowed; flex: 1;">Sắp ra mắt</button>
                    <button onclick="viewTrailer('${m.trailer}', '${m.title}')" class="btn-book" style="flex: 1; background: #444;">Trailer</button>
                </div>
            </div>
        `;
    });
}

// Hàm bổ trợ để xem nhanh trailer mà không cần chọn đặt vé
function viewTrailer(link, title) {
    document.getElementById("movieTitle").innerText = title;
    document.getElementById("trailer").src = link;
    scrollToSection("detailSection");
}


// Hàm hiển thị phim (đưa vào một mảng cụ thể)
function displayMovies(moviesToRender) {
    const movieList = document.getElementById("movieList");
    movieList.innerHTML = "";
    
    if(moviesToRender.length === 0) {
        movieList.innerHTML = "<p style='text-align:center; width:100%'>Không tìm thấy phim phù hợp</p>";
        return;
    }

    moviesToRender.forEach((m) => {
        // Tìm index gốc để chọn đúng phim khi click "Đặt vé"
        const originalIndex = movies.findIndex(movie => movie.title === m.title);
        
        movieList.innerHTML += `
            <div class="movie">
                <img src="${m.poster}">
                <h3>${m.title}</h3>
                <p style="color:#aaa; font-size:14px">${m.genre}</p>
                <button onclick="selectMovie(${originalIndex})" class="btn-book">Đặt vé</button>
            </div>
        `;
    });
}

// Hàm lọc phim chính , phim sắp chiếu
function filterMovies() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const selectedGenre = document.getElementById("genreFilter").value;

    // Lọc cho phim đang chiếu
    const filteredCurrent = movies.filter(movie => {
        const matchesName = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = (selectedGenre === "all" || movie.genre === selectedGenre);
        return matchesName && matchesGenre;
    });
    displayMovies(filteredCurrent);

    // Lọc cho phim sắp chiếu (Sửa lỗi bạn đang gặp)
    const filteredUpcoming = upcomingMovies.filter(movie => {
        const matchesName = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = (selectedGenre === "all" || movie.genre === selectedGenre);
        return matchesName && matchesGenre;
    });
    displayUpcomingMovies(filteredUpcoming);
}

// Gọi lần đầu để hiển thị tất cả phim
displayMovies(movies);

const areas={

"TP Hồ Chí Minh":{

"CGV Vincom Đồng Khởi":["09:00","11:30","14:00","16:30","19:00","21:30"],
"Lotte Cinema Gò Vấp":["09:15","11:45","14:15","16:45","19:15","21:45"],
"Galaxy Nguyễn Du":["09:30","12:00","14:30","17:00","19:30"],
"BHD Star Bitexco":["09:00","11:20","13:40","16:00","18:20","20:40"],
"CGV Aeon Tân Phú":["09:10","11:40","14:10","16:40","19:10"]

},

"Hà Nội":{

"CGV Royal City":["09:00","11:30","14:00","16:30","19:00","21:30"],
"Lotte Cinema Liễu Giai":["09:15","11:45","14:15","16:45","19:15"],
"Beta Mỹ Đình":["09:30","12:00","14:30","17:00","19:30"],
"BHD Star Phạm Ngọc Thạch":["09:00","11:20","13:40","16:00","18:20"],
"CGV Vincom Bà Triệu":["09:10","11:40","14:10","16:40","19:10"]

},

"Đà Nẵng":{

"CGV Vincom Đà Nẵng":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Đà Nẵng":["09:15","11:45","14:15","16:45","19:15"],
"Galaxy Đà Nẵng":["09:30","12:00","14:30","17:00","19:30"]

},

"Cần Thơ":{

"CGV Sense City":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Cần Thơ":["09:15","11:45","14:15","16:45","19:15"]

},

"Hải Phòng":{

"CGV Vincom Hải Phòng":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Hải Phòng":["09:30","12:00","14:30","17:00","19:30"]

},

"Bình Dương":{

"CGV Aeon Bình Dương":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Dĩ An":["09:15","11:45","14:15","16:45","19:15"]

},

"Đồng Nai":{

"CGV Biên Hòa":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Đồng Nai":["09:30","12:00","14:30","17:00","19:30"]

},

"Khánh Hòa":{

"CGV Nha Trang":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Nha Trang":["09:30","12:00","14:30","17:00","19:30"]

},

"Huế":{

"CGV Huế":["09:00","11:30","14:00","16:30","19:00"],
"Lotte Cinema Huế":["09:30","12:00","14:30","17:00","19:30"]

},

"Quảng Ninh":{

"CGV Hạ Long":["09:00","11:30","14:00","16:30","19:00"]

},

"Nghệ An":{

"CGV Vinh Center":["09:00","11:30","14:00","16:30","19:00"]

},

"Thanh Hóa":{

"CGV Thanh Hóa":["09:00","11:30","14:00","16:30","19:00"]

},

"Thái Nguyên":{

"CGV Thái Nguyên":["09:00","11:30","14:00","16:30","19:00"]

},

"Hải Dương":{

"CGV Hải Dương":["09:00","11:30","14:00","16:30","19:00"]

},

"Bắc Ninh":{

"CGV Bắc Ninh":["09:00","11:30","14:00","16:30","19:00"]

},

"Bắc Giang":{

"CGV Bắc Giang":["09:00","11:30","14:00","16:30","19:00"]

},

"Nam Định":{

"CGV Nam Định":["09:00","11:30","14:00","16:30","19:00"]

},

"Vũng Tàu":{

"Lotte Cinema Vũng Tàu":["09:00","11:30","14:00","16:30","19:00"]

},

"Long An":{

"CGV Long An":["09:00","11:30","14:00","16:30","19:00"]

},

"Tiền Giang":{

"CGV Mỹ Tho":["09:00","11:30","14:00","16:30","19:00"]

},

"An Giang":{

"CGV Long Xuyên":["09:00","11:30","14:00","16:30","19:00"]

},

"Lâm Đồng":{

"CGV Đà Lạt":["09:00","11:30","14:00","16:30","19:00"]

},

"Phú Quốc":{

"CGV Phú Quốc":["09:00","11:30","14:00","16:30","19:00"]

},

"Bình Định":{

"CGV Quy Nhơn":["09:00","11:30","14:00","16:30","19:00"]

},

"Quảng Ngãi":{

"CGV Quảng Ngãi":["09:00","11:30","14:00","16:30","19:00"]

}

};


const movieList=document.getElementById("movieList");

movies.forEach((m,i)=>{

movieList.innerHTML+=`
<div class="movie">
<img src="${m.poster}">
<h3>${m.title}</h3>
<button onclick="selectMovie(${i})" class="btn-book">Đặt vé</button>
</div>
`;

});


// Thêm biến để quản lý ngày đã chọn
let selectedDate = "";

function selectMovie(i) {
    document.getElementById("bookingSection").classList.remove("hidden");
    document.getElementById("movieTitle").innerText = movies[i].title;
    const trailerElement = document.getElementById("trailer");
    trailerElement.src = movies[i].trailer;
    document.getElementById("trailer").src = movies[i].trailer;
    
    loadDates(); // Thêm hàm load ngày
    loadAreas();
    createSeats(); // Khởi tạo lại sơ đồ ghế
    scrollToSection("detailSection");
    // Reset thông tin cũ
    selectedCinema = "";
    selectedTime = "";
    selectedSeats = [];
    
    document.getElementById("bookingSection").classList.remove("hidden");
    document.getElementById("movieTitle").innerText = movies[i].title;
    // ... các lệnh còn lại
}

function loadDates() {
    const dateList = document.getElementById("dateList");
    dateList.innerHTML = "";
    const days = ["Chủ Nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + i);
        
        const dayIndex = nextDate.getDay(); // 0 là CN, 6 là T7
        const dayName = days[dayIndex];
        const dateStr = nextDate.getDate() + "/" + (nextDate.getMonth() + 1);
        
        const div = document.createElement("div");
        div.className = `date-item ${i === 0 ? 'active' : ''}`;
        div.innerHTML = `<div>${dayName}</div><b>${dateStr}</b>`;
        div.onclick = function() {
            document.querySelectorAll('.date-item').forEach(el => el.classList.remove('active'));
            this.classList.add('active');
            selectedDate = `${dayName} (${dateStr})`;
        };
        dateList.appendChild(div);
    }
}

// Sửa lại hàm createSeats để giả lập ghế đã đặt
function createSeats() {
    const seatsContainer = document.getElementById("seats");
    seatsContainer.innerHTML = "";
    const letters = "ABCDEFGH";
    selectedSeats = []; // Reset ghế đang chọn
    update();

    for (let r = 0; r < 8; r++) {
        for (let c = 1; c <= 12; c++) {
            const name = letters[r] + c;
            const div = document.createElement("div");
            
            // Giả lập: Một số ghế ngẫu nhiên sẽ bị đã đặt
            const isOccupied = Math.random() < 0.15; 

            div.className = "seat " + (r >= 3 && r <= 5 ? "vip" : "normal");
            if (isOccupied) div.classList.add("occupied");
            
            div.innerText = name;
            
            if (!isOccupied) {
                div.onclick = () => selectSeat(div, name, r);
            }
            
            seatsContainer.appendChild(div);
        }
    }
}


function loadAreas() {
    const list = document.getElementById("areaList");
    list.innerHTML = "";

    for (let area in areas) {
        const li = document.createElement("li");
        li.innerText = area;
        li.onclick = function() {
            // Xóa class active của các khu vực khác
            document.querySelectorAll("#areaList li").forEach(el => el.classList.remove("active-area"));
            // Thêm class active cho khu vực hiện tại
            this.classList.add("active-area");
            loadCinema(area);
            selectedArea = area;
        };
        list.appendChild(li);
    }
}

// Thêm biến toàn cục
let selectedCinema = "";
let selectedTime = "";
function loadCinema(area) {
    const cinemaList = document.getElementById("cinemaList");
    cinemaList.innerHTML = "";

    for (let cinema in areas[area]) {
        const div = document.createElement("div");
        div.className = "cinema-item";
        div.innerHTML = `<h4>${cinema}</h4>`;

        areas[area][cinema].forEach(time => {
            const btn = document.createElement("button");
            btn.className = "time-btn";
            btn.innerText = time;
            btn.onclick = function() {
                // Xóa active của các button thời gian khác
                document.querySelectorAll(".time-btn").forEach(el => el.classList.remove("active-time"));
                this.classList.add("active-time");
                selectedCinema = cinema; 
                selectedTime = time;
                // Bạn có thể lưu lại thời gian đã chọn vào biến toàn cục ở đây
            };
            div.appendChild(btn);
        });

        cinemaList.appendChild(div);
    }
}
function confirmBooking() {
    // Kiểm tra điều kiện bổ sung
    if (!selectedDate) {
        alert("Vui lòng chọn ngày xem phim");
        return;
    }

    if (!selectedCinema || !selectedTime) {
        alert("Vui lòng chọn rạp và suất chiếu");
        return;
    }

    if (selectedSeats.length == 0) {
        alert("Vui lòng chọn ghế");
        return;
    }

    // Lưu vào localStorage
    localStorage.setItem("movie", document.getElementById("movieTitle").innerText);
    localStorage.setItem("cinema", `${selectedCinema} - ${selectedArea}`);
    localStorage.setItem("date", selectedDate);
    localStorage.setItem("time", selectedTime);
    localStorage.setItem("seats", selectedSeats.join(","));
    localStorage.setItem("total", document.getElementById("total").innerText);

    window.location.href = "confirm.html";
}





function selectSeat(div,name,row){

div.classList.toggle("selected");

const index=selectedSeats.indexOf(name);

if(index>-1) selectedSeats.splice(index,1);
else selectedSeats.push(name);

update();

}


function update(){

document.getElementById("seatList").innerText=selectedSeats.join(",");

let total=0;

selectedSeats.forEach(seat=>{

const row=seat.charCodeAt(0)-65;

total+=row>=3&&row<=5?VIP_PRICE:NORMAL_PRICE;

});

document.getElementById("total").innerText=total.toLocaleString();

}


function book(){

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;

if(!name||!email||selectedSeats.length==0){
alert("Nhập đủ thông tin");
return;
}

localStorage.setItem("movie",document.getElementById("movieTitle").innerText);
localStorage.setItem("seats",selectedSeats.join(","));
localStorage.setItem("total",document.getElementById("total").innerText);

window.location.href="payment.html";


document.getElementById("message").innerText="Đặt vé thành công 🎉";

}


function scrollToSection(id){

document.getElementById(id).scrollIntoView({behavior:"smooth"});

}


// dark more and light mode
function toggleTheme() {
    const htmlTag = document.documentElement;
    const btn = document.getElementById("themeBtn");
    
    if (htmlTag.getAttribute("data-theme") === "light") {
        htmlTag.removeAttribute("data-theme");
        btn.innerText = "☀️ Chế độ sáng";
        localStorage.setItem("theme", "dark");
    } else {
        htmlTag.setAttribute("data-theme", "light");
        btn.innerText = "🌙 Chế độ tối";
        localStorage.setItem("theme", "light");
    }
}

// Kiểm tra tùy chọn đã lưu khi tải trang
window.onload = function() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        document.getElementById("themeBtn").innerText = "🌙 Chế độ tối";
    }
    
    // Đừng quên gọi lại hàm hiển thị phim ban đầu
    displayMovies(movies); 
    displayUpcomingMovies();
};
// Hàm di chuyển slider phim
function moveSlider(direction, elementId) {
    const targetId = elementId || "movieList";
    const slider = document.getElementById(targetId);
    const scrollAmount = 300; 
    
    if (slider) {
        slider.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
}


