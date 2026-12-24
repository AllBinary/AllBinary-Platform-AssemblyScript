// Generated Code Do Not Modify
// package org.allbinary.graphics.form

@global export class ScreenInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.form.ScreenInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ScreenInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); ScreenInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ScreenInfo.jclinitDone = true;
        ScreenInfo.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ScreenInfo | null = null;
    static get instance(): ScreenInfo | null {
        ScreenInfo.jclinit();
        return ScreenInfo.jv_instance;
    }
    static set instance(value: ScreenInfo | null) {
        ScreenInfo.jclinit();
        ScreenInfo.jv_instance = value;
    }
    static jclinit_instance(): void {
        ScreenInfo.jv_instance = new ScreenInfo().jinit_ScreenInfo_0();
    }
    SMALL_WIDTH: i32 = 0;
    SMALL_HEIGHT: i32 = 0;
    MEDIUM_WIDTH: i32 = 0;
    MEDIUM_HEIGHT: i32 = 0;

    jfields_ScreenInfo(): void {
    this.SMALL_WIDTH = 320;
    this.SMALL_HEIGHT = 240;
    this.MEDIUM_WIDTH = 800;
    this.MEDIUM_HEIGHT = 600;
    }

    jinit_ScreenInfo_0(): ScreenInfo {
        super.jinit_JObject_0();
        this.jfields_ScreenInfo();
        return this;
    }
    

    static getInstance(): ScreenInfo | null {
        return ScreenInfo.instance;
    }
}

