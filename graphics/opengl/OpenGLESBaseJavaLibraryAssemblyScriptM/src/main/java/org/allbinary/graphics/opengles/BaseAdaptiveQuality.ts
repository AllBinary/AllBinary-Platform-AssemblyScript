// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.LogUtil

@global export class BaseAdaptiveQuality extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.BaseAdaptiveQuality";
    }
    QUALITY: string | null = null;
    CACHED: string | null = null;
    START_METHOD: string | null = null;
    MEASURED: string | null = null;
    SCENE: string | null = null;
    DEMO: string | null = null;
    AVERAGE_MS: string | null = null;
    TARGET_MS: string | null = null;
    LATE_PERCENT: string | null = null;
    STABLE: string | null = null;
    NEXT_LAUNCH: string | null = null;
    MEASURE_METHOD: string | null = null;
    sampler: FrameQuality | null = null;
    source: BaseRenderQualitySource | null = null;
    tag: string | null = null;
    saved: i32 = 0;
    qualityLevel_f: i32 = 0;
    reportedStable: bool = false;
    lastScene: i32 = 0;
    pendingLegacy: bool = false;

    jfields_BaseAdaptiveQuality(): void {
    this.QUALITY = " quality=";
    this.CACHED = " cached=";
    this.START_METHOD = "start";
    this.MEASURED = " measured=";
    this.SCENE = " scene=";
    this.DEMO = "demo";
    this.AVERAGE_MS = " averageMs=";
    this.TARGET_MS = " targetMs=";
    this.LATE_PERCENT = " latePercent=";
    this.STABLE = " stable=";
    this.NEXT_LAUNCH = " nextLaunch=";
    this.MEASURE_METHOD = "measure";
    this.sampler = new FrameQuality().jinit_FrameQuality_0();
    
    
    this.saved = 0;
    this.qualityLevel_f = 0;
    this.reportedStable = false;
    this.lastScene = 0;
    this.pendingLegacy = false;
    }
    

    jinit_BaseAdaptiveQuality_2(source: BaseRenderQualitySource | null, tag: string | null): BaseAdaptiveQuality {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BaseAdaptiveQuality();
        this.source = source;
        this.tag = tag;
        return this;
    }
    

    restore(saved: i32): void {
        if (JThrowable.pending !== null) return;
        this.saved = saved;
        this.qualityLevel_f = (saved >= FrameQuality.LEGACY && saved <= FrameQuality.ULTRA ? saved : FrameQuality.ULTRA);
    }
    

    save(level: i32): void {
    }
    

    qualityLevel(): i32 {
        return this.qualityLevel_f;
    }
    

    legacy(): bool {
        return this.qualityLevel_f == FrameQuality.LEGACY;
    }
    

    start(maximum: i32): void {
        if (JThrowable.pending !== null) return;
        { const jt = JMath.min(maximum, this.qualityLevel_f); if (JThrowable.pending !== null) return; this.qualityLevel_f = jt; }; if (JThrowable.pending !== null) return;
        this.sampler!.reset(); if (JThrowable.pending !== null) return;
        this.lastScene = FrameQuality.NONE;
        this.reportedStable = false;
        jnp<LogUtil | null>(LogUtil.getInstance()).putF(JObject.jtoString(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.tag)).append(this.QUALITY)).append(FrameQuality.name(this.qualityLevel_f))).append(this.CACHED)).appendboolean(this.saved == this.qualityLevel_f)), this, this.START_METHOD); if (JThrowable.pending !== null) return;
    }
    

    samplingDemo(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.source!.scene() == FrameQuality.DEMO) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        if (this.lastScene != FrameQuality.NONE) {
            this.lastScene = FrameQuality.NONE;
            this.sampler!.reset(); if (JThrowable.pending !== null) return false;
            this.reportedStable = false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    measure(now: i64, drewScene: bool, canRestartDemo: bool): bool {
        if (JThrowable.pending !== null) return false;
        if (this.legacy() || this.pendingLegacy) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        let scene: i32 = (drewScene ? this.source!.scene() : FrameQuality.NONE); if (JThrowable.pending !== null) return false;
        if (scene != this.lastScene) {
            this.lastScene = scene;
            this.reportedStable = false;
            this.sampler!.reset(); if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        if (scene != FrameQuality.DEMO) {
            return false;
        }
        let target: i32 = this.source!.targetMs(); if (JThrowable.pending !== null) return false;
        let result: i32 = this.sampler!.sample(now, scene, target, this.qualityLevel_f); if (JThrowable.pending !== null) return false;
        if (result < 0) {
            return false;
        }
        let stable: bool = result == this.qualityLevel_f;
        if (stable && this.reportedStable) {
            return false;
        }
        this.reportedStable = stable;
        this.pendingLegacy = result == FrameQuality.LEGACY && !canRestartDemo;
        jnp<LogUtil | null>(LogUtil.getInstance()).putF(JObject.jtoString(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.tag)).append(this.MEASURED)).append(FrameQuality.name(this.qualityLevel_f))).append(this.SCENE)).append(this.DEMO)).append(this.AVERAGE_MS)).appendint(this.sampler!.averageMs())).append(this.TARGET_MS)).appendint(target)).append(this.LATE_PERCENT)).appendint(this.sampler!.latePercent())).append(this.QUALITY)).append(FrameQuality.name(result))).append(this.STABLE)).appendboolean(stable)).append(this.NEXT_LAUNCH)).appendboolean(this.pendingLegacy)), this, this.MEASURE_METHOD); if (JThrowable.pending !== null) return false;
        if (result != this.saved) {
            this.save(result); if (JThrowable.pending !== null) return false;
            this.saved = result;
        } if (JThrowable.pending !== null) return false;
        if (stable || this.pendingLegacy) {
            return false;
        }
        this.qualityLevel_f = result;
        return true;
    }
    

    static scaledSize(size: i32, level: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        if (level == FrameQuality.LOW || level == FrameQuality.MEDIUM) {
            return JMath.max(1, size * ((level == FrameQuality.MEDIUM ? 3 : 2)) / 4);
        } if (JThrowable.pending !== null) return 0;
        return size;
    }
}

