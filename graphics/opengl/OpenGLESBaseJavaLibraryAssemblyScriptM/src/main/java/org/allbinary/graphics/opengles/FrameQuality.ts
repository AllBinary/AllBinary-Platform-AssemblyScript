// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles

// Sample only consecutive frames from the same driving scene. Times are monotonic milliseconds. 
@global export class FrameQuality extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.FrameQuality";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FrameQuality.jclinitDone) return;
        const jsaved = JThrowable.take(); FrameQuality.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FrameQuality.jclinitDone = true;
        FrameQuality.jclinit_NAMES(); if (JThrowable.pending !== null) return;
    }
    static readonly LEGACY: i32 = 0;
    static readonly LOW: i32 = 1;
    static readonly MEDIUM: i32 = 2;
    static readonly HIGH: i32 = 3;
    static readonly ULTRA: i32 = 4;
    static readonly NONE: i32 = 0;
    static readonly DEMO: i32 = 1;
    static readonly GAME_START: i32 = 2;
    @lazy static jv_NAMES: StaticArray<string | null> | null = null;
    static get NAMES(): StaticArray<string | null> | null {
        FrameQuality.jclinit();
        return FrameQuality.jv_NAMES;
    }
    static set NAMES(value: StaticArray<string | null> | null) {
        FrameQuality.jclinit();
        FrameQuality.jv_NAMES = value;
    }
    static jclinit_NAMES(): void {
        FrameQuality.jv_NAMES = StaticArray.fromArray<string | null>(["Legacy", "Low", "Medium", "High", "Ultra"]);
    }
    static readonly WINDOW_MS: i32 = 3000;
    static readonly CLOCK_TOLERANCE_MS: i32 = 1;
    static readonly LATE_LIMIT_PERCENT: i32 = 20;
    scene: i32 = 0;
    previous: i64 = 0;
    readyAt: i64 = 0;
    elapsed: i64 = 0;
    count: i32 = 0;
    late: i32 = 0;
    slowWindows: i32 = 0;
    averageMs_f: i32 = 0;
    latePercent_f: i32 = 0;

    jfields_FrameQuality(): void {
    this.scene = 0;
    this.previous = 0;
    this.readyAt = 0;
    this.elapsed = 0;
    this.count = 0;
    this.late = 0;
    this.slowWindows = 0;
    this.averageMs_f = 0;
    this.latePercent_f = 0;
    }

    jinit_FrameQuality_0(): FrameQuality {
        super.jinit_JObject_0();
        this.jfields_FrameQuality();
        return this;
    }
    

    averageMs(): i32 {
        return this.averageMs_f;
    }
    

    latePercent(): i32 {
        return this.latePercent_f;
    }
    

    static name(level: i32): string | null {
        return JArrays.get(FrameQuality.NAMES, level);
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        this.scene = FrameQuality.NONE;
        this.slowWindows = 0;
    }
    

    sample(now: i64, currentScene: i32, targetMs: i32, level: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let delta: i64 = now - this.previous;
        this.previous = now;
        if (currentScene != FrameQuality.DEMO || currentScene != this.scene || delta <= (<i64>0) || delta > (<i64>500)) {
            this.scene = currentScene;
            this.readyAt = now + (<i64>(FrameQuality.WINDOW_MS));
            this.elapsed = (<i64>0);
            this.count = 0;
            this.late = 0;
            this.slowWindows = 0;
            return -1;
        }
        if (now < this.readyAt) {
            return -1;
        }
        this.elapsed += delta;
        this.count++;
        if (delta > (<i64>(targetMs + FrameQuality.CLOCK_TOLERANCE_MS))) {
            this.late++;
        }
        if (this.elapsed < (<i64>(FrameQuality.WINDOW_MS))) {
            return -1;
        }
        { const jt = (<i32>((jldiv(<i64>((this.elapsed + (<i64>(this.count / 2)))), <i64>((<i64>(this.count))))))); if (JThrowable.pending !== null) return 0; this.averageMs_f = jt; }; if (JThrowable.pending !== null) return 0;
        { const jt = jidiv(<i32>(this.late * 100), <i32>(this.count)); if (JThrowable.pending !== null) return 0; this.latePercent_f = jt; }; if (JThrowable.pending !== null) return 0;
        let slow: bool = this.latePercent_f >= FrameQuality.LATE_LIMIT_PERCENT || (this.latePercent_f >= 10 && this.averageMs_f > targetMs + FrameQuality.CLOCK_TOLERANCE_MS);
        this.elapsed = (<i64>0);
        this.count = 0;
        this.late = 0;
        if (!slow) {
            this.slowWindows = 0;
            return level;
        }
        this.slowWindows++;
        if (this.slowWindows < 2 && this.averageMs_f < targetMs * 3 / 2) { if (JThrowable.pending !== null) return 0;
            return -1;
        } if (JThrowable.pending !== null) return 0;
        this.slowWindows = 0;
        this.readyAt = now + (<i64>750);
        return JMath.max(FrameQuality.LEGACY, level - 1);
    }
}

