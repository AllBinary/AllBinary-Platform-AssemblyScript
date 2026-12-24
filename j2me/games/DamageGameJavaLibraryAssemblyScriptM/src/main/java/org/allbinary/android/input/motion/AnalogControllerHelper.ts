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
// package org.allbinary.android.input.motion
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.time.TimeDelayHelper

@global export class AnalogControllerHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.android.input.motion.AnalogControllerHelper";
    }
    reduceTimeFactor: i32 = 0;
    SCALE_VALUE: i32 = 0;
    rightTimeElapsedHelper: TimeDelayHelper | null = null;
    leftTimeElapsedHelper: TimeDelayHelper | null = null;
    downTimeElapsedHelper: TimeDelayHelper | null = null;
    upTimeElapsedHelper: TimeDelayHelper | null = null;

    jfields_AnalogControllerHelper(): void {
    
    this.SCALE_VALUE = jnp<AnalogControllerConfigurationFactory | null>(AnalogControllerConfigurationFactory.getInstance()).SCALE_VALUE;
    this.rightTimeElapsedHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(0);
    this.leftTimeElapsedHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(0);
    this.downTimeElapsedHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(0);
    this.upTimeElapsedHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(0);
    }
    

    jinit_AnalogControllerHelper_1(reduceTimeFactor: i32): AnalogControllerHelper {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AnalogControllerHelper();
        this.reduceTimeFactor = reduceTimeFactor;
        return this;
    }
    

    right(collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null, xAnalogValue: i32): void {
        if (JThrowable.pending !== null) return;
        this.rightTimeElapsedHelper!.delay = ((this.SCALE_VALUE - xAnalogValue) >> this.reduceTimeFactor);
        if (this.rightTimeElapsedHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            collidableDestroyableDamageableLayer!.right(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    left(collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null, xAnalogValue: i32): void {
        if (JThrowable.pending !== null) return;
        this.leftTimeElapsedHelper!.delay = ((this.SCALE_VALUE + xAnalogValue) >> this.reduceTimeFactor);
        if (this.leftTimeElapsedHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            collidableDestroyableDamageableLayer!.left(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    up(collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null, xAnalogValue: i32): void {
        if (JThrowable.pending !== null) return;
        this.upTimeElapsedHelper!.delay = ((this.SCALE_VALUE - xAnalogValue) >> this.reduceTimeFactor);
        if (this.upTimeElapsedHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            collidableDestroyableDamageableLayer!.up(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    down(collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null, xAnalogValue: i32): void {
        if (JThrowable.pending !== null) return;
        this.downTimeElapsedHelper!.delay = ((this.SCALE_VALUE + xAnalogValue) >> this.reduceTimeFactor);
        if (this.downTimeElapsedHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            collidableDestroyableDamageableLayer!.down(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

