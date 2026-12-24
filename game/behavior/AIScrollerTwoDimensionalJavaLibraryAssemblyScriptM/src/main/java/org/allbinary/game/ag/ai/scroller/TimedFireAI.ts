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
// package org.allbinary.game.ag.ai.scroller
// import javax.microedition.lcdui.Canvas
// import org.allbinary.game.ai.BasicAI
// import org.allbinary.game.input.GameInput
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.time.GameTickTimeDelayHelperFactory
// import org.allbinary.time.TimeDelayHelper

@global export class TimedFireAI extends BasicAI {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.scroller.TimedFireAI";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TimedFireAI.jclinitDone) return;
        const jsaved = JThrowable.take(); TimedFireAI.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TimedFireAI.jclinitDone = true;
        TimedFireAI.jclinit_TIME(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_TIME: JInteger | null = null;
    static get TIME(): JInteger | null {
        TimedFireAI.jclinit();
        return TimedFireAI.jv_TIME;
    }
    static set TIME(value: JInteger | null) {
        TimedFireAI.jclinit();
        TimedFireAI.jv_TIME = value;
    }
    static jclinit_TIME(): void {
        TimedFireAI.jv_TIME = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(1);
    }
    maxFireDelayTimeHelper: TimeDelayHelper | null = null;
    delay: i32 = 0;

    jfields_TimedFireAI(): void {
    this.maxFireDelayTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(0);
    
    }
    

    jinit_TimedFireAI_3(delay: i32, ownerLayerInterface: AllBinaryLayer | null, gameInput: GameInput | null): TimedFireAI {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicAI_2(ownerLayerInterface, gameInput);
        this.jfields_TimedFireAI();
        this.delay = delay;
        return this;
    }
    

    processAI(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let timeFiredInterface: TimeFiredInterface | null = changetype<TimeFiredInterface | null>(this.getOwnerLayerInterface()); if (JThrowable.pending !== null) return;
        if (this.maxFireDelayTimeHelper!.isTime(jnp<GameTickTimeDelayHelper | null>(GameTickTimeDelayHelperFactory.getInstance()).startTime) && timeFiredInterface!.getLastFireTime() + this.maxFireDelayTimeHelper!.delay < this.maxFireDelayTimeHelper!.getStartTime()) { if (JThrowable.pending !== null) return;
            super.processKeyAI(Canvas.KEY_NUM1); if (JThrowable.pending !== null) return;
            this.maxFireDelayTimeHelper!.delay = this.delay;
        } if (JThrowable.pending !== null) return;
    }
}

