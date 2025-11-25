// 현재 주 계산
let currentWeekOffset = 0;
let currentFilter = 'all';

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    renderCalendar();
    setupEventListeners();
});

// 이벤트 리스너 설정
function setupEventListeners() {
    document.getElementById('prevWeek').addEventListener('click', () => {
        currentWeekOffset--;
        renderCalendar();
    });

    document.getElementById('nextWeek').addEventListener('click', () => {
        currentWeekOffset++;
        renderCalendar();
    });

    // 이번 주 버튼
    document.getElementById('todayBtn').addEventListener('click', () => {
        currentWeekOffset = 0;
        renderCalendar();
    });

    // 필터 탭
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderCalendar();
        });
    });

    // 모달 닫기
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === document.getElementById('eventModal')) {
            closeModal();
        }
    });
}

// 주의 시작일과 종료일 계산
function getWeekDates(offset = 0) {
    const today = new Date();
    const currentDay = today.getDay();
    const diff = currentDay === 0 ? -6 : 1 - currentDay; // 월요일 시작
    
    const monday = new Date(today);
    monday.setDate(today.getDate() + diff + (offset * 7));
    monday.setHours(0, 0, 0, 0);
    
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    
    return { monday, sunday };
}

// 날짜 포맷팅
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function formatDisplayDate(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}/${day}`;
}

// 요일 이름
function getDayName(dayIndex) {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return days[dayIndex];
}

// 캘린더 렌더링
function renderCalendar() {
    const { monday, sunday } = getWeekDates(currentWeekOffset);
    
    // 주 표시 업데이트
    document.getElementById('currentWeek').textContent = 
        `${formatDisplayDate(monday)} - ${formatDisplayDate(sunday)}`;
    
    // 이번 주 버튼 표시/숨김
    const todayBtn = document.getElementById('todayBtn');
    if (currentWeekOffset === 0) {
        todayBtn.style.display = 'none';
    } else {
        todayBtn.style.display = 'inline-block';
    }
    
    const calendarGrid = document.getElementById('calendar');
    calendarGrid.innerHTML = '';
    
    const today = formatDate(new Date());
    
    // 7일 생성 (월-일)
    for (let i = 0; i < 7; i++) {
        const currentDate = new Date(monday);
        currentDate.setDate(monday.getDate() + i);
        const dateStr = formatDate(currentDate);
        const dayIndex = currentDate.getDay();
        
        const dayColumn = document.createElement('div');
        dayColumn.className = 'day-column';
        
        const dayHeader = document.createElement('div');
        let headerClass = 'day-header';
        if (dateStr === today) headerClass += ' today';
        if (dayIndex === 0) headerClass += ' sunday';
        if (dayIndex === 6) headerClass += ' saturday';
        dayHeader.className = headerClass;
        dayHeader.innerHTML = `
            <div class="day-name">${getDayName(dayIndex)}</div>
            <div class="day-date">${currentDate.getDate()}</div>
        `;
        
        dayColumn.appendChild(dayHeader);
        
        // 이벤트 컨테이너
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'events-container';
        
        // 해당 날짜의 이벤트 필터링
        let dayEvents = economicEvents.filter(event => event.date === dateStr);
        
        // 필터 적용
        if (currentFilter === 'high') {
            dayEvents = dayEvents.filter(event => event.importance === 'high');
        } else if (currentFilter === 'korea') {
            dayEvents = dayEvents.filter(event => event.country === '한국');
        } else if (currentFilter === 'usa') {
            dayEvents = dayEvents.filter(event => event.country === '미국');
        }
        
        dayEvents.forEach(event => {
            const eventCard = createEventCard(event);
            eventsContainer.appendChild(eventCard);
        });
        
        if (dayEvents.length === 0) {
            const noEvent = document.createElement('div');
            noEvent.className = 'no-events';
            noEvent.textContent = '일정 없음';
            eventsContainer.appendChild(noEvent);
        }
        
        dayColumn.appendChild(eventsContainer);
        
        calendarGrid.appendChild(dayColumn);
    }
}

// 국가별 국기 이모지 매핑
function getCountryFlag(country) {
    const flags = {
        '한국': '🇰🇷',
        '미국': '🇺🇸',
        '일본': '🇯🇵',
        '중국': '🇨🇳',
        '유럽': '🇪🇺',
        '영국': '🇬🇧',
        '독일': '🇩🇪',
        '프랑스': '🇫🇷'
    };
    return flags[country] || '🌐';
}

// 이벤트 카드 생성
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = `event-card ${event.importance}`;
    card.onclick = () => showEventDetails(event);
    
    const importanceText = {
        'high': '높음',
        'medium': '중간',
        'low': '낮음'
    };
    
    // 발표 완료 여부 확인
    const eventDate = new Date(event.date + ' ' + event.time);
    const now = new Date();
    const isPast = eventDate < now;
    const isAnnounced = isPast && event.result && event.result.announced;
    
    const countryFlag = getCountryFlag(event.country);
    
    // 발표 수치 표시 HTML
    let resultHTML = '';
    if (isAnnounced && event.result) {
        resultHTML = `
            <div class="event-result">
                <span class="result-badge-small">발표완료</span>
                <span class="result-value-small">${event.result.value}</span>
            </div>
        `;
    }
    
    card.innerHTML = `
        <div class="event-time">${event.time}${isAnnounced ? ' ✓' : ''}</div>
        <div class="event-title">${event.title}</div>
        ${resultHTML}
        <div class="event-meta">
            <span class="event-country">${countryFlag} ${event.country}</span>
            <span class="importance-badge ${event.importance}">
                ${importanceText[event.importance]}
            </span>
        </div>
    `;
    
    return card;
}

// 이벤트 상세 정보 표시
function showEventDetails(event) {
    const countryFlag = getCountryFlag(event.country);
    document.getElementById('modalTitle').textContent = `${countryFlag} ${event.title}`;
    document.getElementById('modalTime').textContent = `${event.date} ${event.time}`;
    document.getElementById('modalSummary').textContent = event.summary;
    
    // 영향도 표시
    setImpactBar('impactMarket', event.impact.market);
    setImpactBar('impactRealEstate', event.impact.realEstate);
    setImpactBar('impactStock', event.impact.stock);
    
    // 발표 결과 표시
    renderResult(event);
    
    // 관련 기사 표시
    renderArticles(event.articles);
    
    document.getElementById('eventModal').style.display = 'block';
}

// 발표 결과 렌더링
function renderResult(event) {
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    
    // 발표일이 지났는지 확인
    const eventDate = new Date(event.date + ' ' + event.time);
    const now = new Date();
    const isPast = eventDate < now;
    
    if (!isPast || !event.result || !event.result.announced) {
        resultSection.style.display = 'none';
        return;
    }
    
    resultSection.style.display = 'block';
    
    resultContent.innerHTML = `
        <span class="result-badge announced">발표 완료</span>
        <div class="result-grid">
            <div class="result-item">
                <div class="result-label">발표 수치</div>
                <div class="result-value">${event.result.value}</div>
                ${event.result.previous ? `<div class="result-change">이전: ${event.result.previous}</div>` : ''}
            </div>
        </div>
        ${event.result.analysis ? `
            <div class="result-analysis">
                <div class="result-analysis-label">분석</div>
                <div class="result-analysis-text">${event.result.analysis}</div>
            </div>
        ` : ''}
    `;
}

// 관련 기사 렌더링
function renderArticles(articles) {
    const articlesContainer = document.getElementById('relatedArticles');
    articlesContainer.innerHTML = '';
    
    if (!articles || articles.length === 0) {
        articlesContainer.innerHTML = '<div class="no-articles">관련 기사가 없습니다.</div>';
        return;
    }
    
    articles.forEach(article => {
        const articleItem = document.createElement('div');
        articleItem.className = 'article-item';
        articleItem.onclick = () => {
            if (article.url && article.url !== '#') {
                window.open(article.url, '_blank');
            }
        };
        
        articleItem.innerHTML = `
            <div class="article-icon">📄</div>
            <div class="article-title">${article.title}</div>
        `;
        
        articlesContainer.appendChild(articleItem);
    });
}

// 영향도 바 설정
function setImpactBar(elementId, value) {
    const element = document.getElementById(elementId);
    const valueElement = document.getElementById(elementId + 'Value');
    
    setTimeout(() => {
        element.style.width = value + '%';
    }, 100);
    
    if (value >= 70) {
        element.className = 'impact-fill high';
    } else if (value >= 40) {
        element.className = 'impact-fill medium';
    } else {
        element.className = 'impact-fill low';
    }
    
    if (valueElement) {
        valueElement.textContent = value;
    }
}

// 모달 닫기
function closeModal() {
    document.getElementById('eventModal').style.display = 'none';
}
