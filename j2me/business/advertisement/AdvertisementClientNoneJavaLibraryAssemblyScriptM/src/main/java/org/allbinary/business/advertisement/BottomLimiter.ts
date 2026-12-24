/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.business.advertisement
// import org.allbinary.game.GameAdState
// import org.allbinary.graphics.displayable.DisplayInfoSingleton

@global export class BottomLimiter extends JObject {

    jclassName(): string {
        return "org.allbinary.business.advertisement.BottomLimiter";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BottomLimiter.jclinitDone) return;
        const jsaved = JThrowable.take(); BottomLimiter.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BottomLimiter.jclinitDone = true;
        BottomLimiter.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BottomLimiter | null = null;
    static get instance(): BottomLimiter | null {
        BottomLimiter.jclinit();
        return BottomLimiter.jv_instance;
    }
    static set instance(value: BottomLimiter | null) {
        BottomLimiter.jclinit();
        BottomLimiter.jv_instance = value;
    }
    static jclinit_instance(): void {
        BottomLimiter.jv_instance = new BottomLimiter().jinit_BottomLimiter_0();
    }
    bottom: i32 = 0;
    deltaY: i32 = 0;
    lower: i32 = 0;
    higher: i32 = 0;

    jfields_BottomLimiter(): void {
    this.bottom = 0;
    this.deltaY = 0;
    this.lower = 0;
    this.higher = 0;
    }
    

    static getInstance(): BottomLimiter | null {
        return BottomLimiter.instance;
    }
    

    jinit_BottomLimiter_0(): BottomLimiter {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BottomLimiter();
        return this;
    }
    

    init(lower: i32, higher: i32): void {
        if (JThrowable.pending !== null) return;
        this.lower = lower;
        this.higher = higher;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        let gameAdState: GameAdState | null = jnp<GameAdStateFactory | null>(GameAdStateFactory.getInstance()).getCurrentInstance(); if (JThrowable.pending !== null) return;
        if (gameAdState!.isShowingAt()) { if (JThrowable.pending !== null) return;
            this.deltaY = this.higher;
        } else { if (JThrowable.pending !== null) return;
            this.deltaY = this.lower;
        } if (JThrowable.pending !== null) return;
        { const jt = displayInfo!.getLastHeight() - this.deltaY; if (JThrowable.pending !== null) return; this.bottom = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getDeltaY(): i32 {
        return this.deltaY;
    }
    

    getBottom(): i32 {
        return this.bottom;
    }
}

