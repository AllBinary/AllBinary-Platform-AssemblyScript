// Generated Code Do Not Modify
// package org.allbinary.game.displayable.canvas
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.Graphics
// import org.allbinary.canvas.BaseGameStatistics
// import org.allbinary.canvas.GameStatisticsFactory

//J2SEForJ2ME
@global export class NullDisplayable extends Canvas {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.NullDisplayable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullDisplayable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullDisplayable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullDisplayable.jclinitDone = true;
        NullDisplayable.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NullDisplayable | null = null;
    static get SINGLETON(): NullDisplayable | null {
        NullDisplayable.jclinit();
        return NullDisplayable.jv_SINGLETON;
    }
    static set SINGLETON(value: NullDisplayable | null) {
        NullDisplayable.jclinit();
        NullDisplayable.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullDisplayable.jv_SINGLETON = new NullDisplayable().jinit_NullDisplayable_0();
    }
    baseGameStatistics: BaseGameStatistics | null = null;

    jfields_NullDisplayable(): void {
    this.baseGameStatistics = GameStatisticsFactory.getInstance();
    }
    

    static getInstance(): NullDisplayable | null {
        return NullDisplayable.SINGLETON;
    }
    

    jinit_NullDisplayable_0(): NullDisplayable {
        if (JThrowable.pending !== null) return this;
        super.jinit_Canvas_0();
        this.jfields_NullDisplayable();
        return this;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.baseGameStatistics!.nextRefresh(); if (JThrowable.pending !== null) return;
    }
}

