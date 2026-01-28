let inputTarget = null;      // 入力（分）
let timerDisplay = null;     // 表示（00:00）
let pauseBtn = null;
let record = null;

let startTime = null;
let remainingTime = 0;       // ミリ秒
let timerId = null;
let isPaused = false;

/* 目標時間設定 */
document.addEventListener('DOMContentLoaded', function() {
    inputTarget = document.getElementById('targetTime');
    timerDisplay = document.getElementById('timerDisplay');
    pauseBtn = document.getElementById('pause');
    record = document.getElementById('record');
let inputTarget = null;      // 入力（分）
let timerDisplay = null;     // 表示（00:00）
let pauseBtn = null;
let record = null;

let startTime = null;
let remainingTime = 0;       // ミリ秒
let timerId = null;
let isPaused = false;

/* 目標時間設定 */
document.addEventListener('DOMContentLoaded', function() {
    inputTarget = document.getElementById('targetTime');
    timerDisplay = document.getElementById('timerDisplay');
    pauseBtn = document.getElementById('pause');
    record = document.getElementById('record');

    const start = document.getElementById('start');
    const reset = document.getElementById('reset');
    const recordResetButton = document.getElementById('recordResetButton');

    if (start) start.addEventListener('click', OnStartClick);
    if (pauseBtn) pauseBtn.addEventListener('click', OnPauseClick);
    if (reset) reset.addEventListener('click', OnResetClick);
    if (recordResetButton) recordResetButton.addEventListener('click', OnrecordResetClick);

    pauseBtn.disabled = true;
    ShowRecord();
});

/* ミリ秒 -> mm:ss 変換 */
function ConvertTimer(time) {
    if (time < 0) time = 0;
    const totalSeconds = Math.floor(time / 1000);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);
    const secondStr = (seconds < 10 ? '0' : '') + String(seconds);
    const minutesStr = (minutes < 10 ? '0' : '') + String(minutes);
    return minutesStr + ":" + secondStr;
}

function UpdateTimer() {
    if (startTime === null) return;
    const nowTime = Date.now();
    const elapsedTime = nowTime - startTime;
    const newRemaining = remainingTime - elapsedTime;

    timerDisplay.innerHTML = ConvertTimer(newRemaining);

    if (newRemaining <= 0) {
        // 終了処理
        OnStopTimer(); // タイマー停止とremainingTime更新
        timerDisplay.innerHTML = "00:00";

        const inputMinutes = Number(inputTarget.value) || 0;
        SaveRecord(inputMinutes);

        alert("目標達成！");
    }
}

function OnStartClick() {
    // 二重起動防止
    if (timerId !== null) return; // すでに動作中なら無視

    const input = Number(inputTarget.value);
    if (!input || input <= 0) {
        alert("目標時間を入力してください");
        return;
    }

    remainingTime = input * 60 * 1000;
    timerDisplay.innerHTML = ConvertTimer(remainingTime);

    startTime = Date.now();
    timerId = setInterval(UpdateTimer, 1000);
    UpdateTimer();

    pauseBtn.disabled = false;
    pauseBtn.value = "一時停止";
    isPaused = false;
}

function OnPauseClick() {
    if (!isPaused) { // 一時停止する
        // 一時停止時に経過分を remainingTime に反映してタイマー停止
        if (timerId !== null) {
            // Update remainingTime based on elapsed since startTime
            const now = Date.now();
            const elapsed = now - startTime;
            remainingTime = remainingTime - elapsed;
        }
        OnStopTimer();
        isPaused = true;
        pauseBtn.value = "再開";
    } else { // 再開する
        startTime = Date.now();
        timerId = setInterval(UpdateTimer, 1000);
        isPaused = false;
        pauseBtn.value = "一時停止";
        UpdateTimer();
    }
}

function OnStopTimer() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
    // startTime は保持/リセットは呼び出し元の意図に合わせて行う。
    // ここでは startTime をクリアしておく（再開時は再設定する）
    startTime = null;
}

function OnResetClick() {
    OnStopTimer();
    remainingTime = 0;
    startTime = null;
    timerDisplay.innerHTML = "00:00";
    pauseBtn.value = "一時停止";
    pauseBtn.disabled = true;
    isPaused = false;
}

/* 記録保存 */
function SaveRecord(minutes) {
    const data = JSON.parse(localStorage.getItem("timerRecord")) || {
        count: 0,
        total: 0
    };

    data.count += 1;
    data.total += minutes;

    localStorage.setItem("timerRecord", JSON.stringify(data));
    ShowRecord();
}

function ShowRecord() {
    const data = JSON.parse(localStorage.getItem("timerRecord"));
    if (data && record) {
        // 改行 '\n' は <p> では無視されるので textContent を使う
        record.textContent = `達成回数：${data.count}回\n合計時間：${data.total}分`;
    } else if (record) {
        record.textContent = "記録はありません";
    }
}

function OnrecordResetClick() {
    if (confirm("記録をリセットしますか？")) {
        localStorage.removeItem("timerRecord");
        ShowRecord();
        alert("記録をリセットしました");
    }
}

/*試験日カウントダウン*/
const CountdownDateInput = document.getElementById("CountdownDate");
const CountdownSet = document.getElementById("CountdownSet");

// 保存されている試験日を読み込み
const savedCountdownDate = localStorage.getItem("CountdownDate");
if (savedCountdownDate) {
    CountdownDateInput.value = savedCountdownDate;
    updateCountdownSet(savedCountdownDate);
}

// 試験日変更時
CountdownDateInput.addEventListener("change", () => {
    const date = CountdownDateInput.value;
    localStorage.setItem("CountdownDate", date);
    updateCountdownSet(date);
});

function updateCountdownSet(dateStr) {
    if (!dateStr) {
        CountdownSet.textContent = "試験日を設定する";
        return;
    }

    const today = new Date();
    const CountdownDate = new Date(dateStr);
    const diff = Math.ceil(
        (CountdownDate - today) / (1000 * 60 * 60 * 24)
    );

    CountdownSet.textContent =
        diff >= 0 ? `試験日まで あと ${diff} 日` : "試験日は終了しました";
}

    const start = document.getElementById('start');
    const reset = document.getElementById('reset');
    const recordResetButton = document.getElementById('recordResetButton');

    if (start) start.addEventListener('click', OnStartClick);
    if (pauseBtn) pauseBtn.addEventListener('click', OnPauseClick);
    if (reset) reset.addEventListener('click', OnResetClick);
    if (recordResetButton) recordResetButton.addEventListener('click', OnrecordResetClick);

    pauseBtn.disabled = true;
    ShowRecord();
});

/* ミリ秒 -> mm:ss 変換 */
function ConvertTimer(time) {
    if (time < 0) time = 0;
    const totalSeconds = Math.floor(time / 1000);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);
    const secondStr = (seconds < 10 ? '0' : '') + String(seconds);
    const minutesStr = (minutes < 10 ? '0' : '') + String(minutes);
    return minutesStr + ":" + secondStr;
}

function UpdateTimer() {
    if (startTime === null) return;
    const nowTime = Date.now();
    const elapsedTime = nowTime - startTime;
    const newRemaining = remainingTime - elapsedTime;

    timerDisplay.innerHTML = ConvertTimer(newRemaining);

    if (newRemaining <= 0) {
        // 終了処理
        OnStopTimer(); // タイマー停止とremainingTime更新
        timerDisplay.innerHTML = "00:00";

        const inputMinutes = Number(inputTarget.value) || 0;
        SaveRecord(inputMinutes);

        alert("目標達成！");
    }
}

function OnStartClick() {
    // 二重起動防止
    if (timerId !== null) return; // すでに動作中なら無視

    const input = Number(inputTarget.value);
    if (!input || input <= 0) {
        alert("目標時間を入力してください");
        return;
    }

    remainingTime = input * 60 * 1000;
    timerDisplay.innerHTML = ConvertTimer(remainingTime);

    startTime = Date.now();
    timerId = setInterval(UpdateTimer, 1000);
    UpdateTimer();

    pauseBtn.disabled = false;
    pauseBtn.value = "一時停止";
    isPaused = false;
}

function OnPauseClick() {
    if (!isPaused) { // 一時停止する
        // 一時停止時に経過分を remainingTime に反映してタイマー停止
        if (timerId !== null) {
            // Update remainingTime based on elapsed since startTime
            const now = Date.now();
            const elapsed = now - startTime;
            remainingTime = remainingTime - elapsed;
        }
        OnStopTimer();
        isPaused = true;
        pauseBtn.value = "再開";
    } else { // 再開する
        startTime = Date.now();
        timerId = setInterval(UpdateTimer, 1000);
        isPaused = false;
        pauseBtn.value = "一時停止";
        UpdateTimer();
    }
}

function OnStopTimer() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
    // startTime は保持/リセットは呼び出し元の意図に合わせて行う。
    // ここでは startTime をクリアしておく（再開時は再設定する）
    startTime = null;
}

function OnResetClick() {
    OnStopTimer();
    remainingTime = 0;
    startTime = null;
    timerDisplay.innerHTML = "00:00";
    pauseBtn.value = "一時停止";
    pauseBtn.disabled = true;
    isPaused = false;
}

/* 記録保存 */
function SaveRecord(minutes) {
    const data = JSON.parse(localStorage.getItem("timerRecord")) || {
        count: 0,
        total: 0
    };

    data.count += 1;
    data.total += minutes;

    localStorage.setItem("timerRecord", JSON.stringify(data));
    ShowRecord();
}

function ShowRecord() {
    const data = JSON.parse(localStorage.getItem("timerRecord"));
    if (data && record) {
        // 改行 '\n' は <p> では無視されるので textContent を使う
        record.textContent = `達成回数：${data.count}回\n合計時間：${data.total}分`;
    } else if (record) {
        record.textContent = "記録はありません";
    }
}

function OnrecordResetClick() {
    if (confirm("記録をリセットしますか？")) {
        localStorage.removeItem("timerRecord");
        ShowRecord();
        alert("記録をリセットしました");
    }
}

// ===== 試験日カウントダウン =====
const examDateInput = document.getElementById("examDate");
const examCountdown = document.getElementById("examCountdown");

// 保存されている試験日を読み込み
const savedExamDate = localStorage.getItem("examDate");
if (savedExamDate) {
    examDateInput.value = savedExamDate;
    updateExamCountdown(savedExamDate);
}

// 試験日変更時
examDateInput.addEventListener("change", () => {
    const date = examDateInput.value;
    localStorage.setItem("examDate", date);
    updateExamCountdown(date);
});

function updateExamCountdown(dateStr) {
    if (!dateStr) {
        examCountdown.textContent = "試験日を設定する";
        return;
    }

    const today = new Date();
    const examDate = new Date(dateStr);
    const diff = Math.ceil(
        (examDate - today) / (1000 * 60 * 60 * 24)
    );

    examCountdown.textContent =
        diff >= 0 ? `試験日まで ${diff} 日` : "試験日は終了しました";
}

// ===== カレンダー表示 =====
const calendar = document.getElementById("calendar");
const toggle = document.getElementById("calendarToggle");

toggle.addEventListener("change", () => {
    if (toggle.value === "") {
        createCalendar();
    }
});

function createCalendar() {
    calendar.innerHTML = "";

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const lastDate = new Date(year, month + 1, 0).getDate();
    const records = JSON.parse(localStorage.getItem("dailyRecords") || "{}");

    for (let day = 1; day <= lastDate; day++) {
        const dateKey = `${year}-${month + 1}-${day}`;
        const cell = document.createElement("div");
        cell.className = "calendar-day";
        cell.textContent = day;

        if (records[dateKey]) {
            cell.classList.add("achieved");
            cell.innerHTML = `
                ${day}<br>
                ${records[dateKey].total}分
            `;
        }

        calendar.appendChild(cell);
    }
}


