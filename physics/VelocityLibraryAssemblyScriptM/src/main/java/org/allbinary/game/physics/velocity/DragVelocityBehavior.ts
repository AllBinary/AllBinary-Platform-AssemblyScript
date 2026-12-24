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
// package org.allbinary.game.physics.velocity
// import org.allbinary.logic.math.BasicDecimal

@global export class DragVelocityBehavior extends VelocityBehaviorBase {

    jclassName(): string {
        return "org.allbinary.game.physics.velocity.DragVelocityBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DragVelocityBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); DragVelocityBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DragVelocityBehavior.jclinitDone = true;
        DragVelocityBehavior.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DragVelocityBehavior | null = null;
    static get instance(): DragVelocityBehavior | null {
        DragVelocityBehavior.jclinit();
        return DragVelocityBehavior.jv_instance;
    }
    static set instance(value: DragVelocityBehavior | null) {
        DragVelocityBehavior.jclinit();
        DragVelocityBehavior.jv_instance = value;
    }
    static jclinit_instance(): void {
        DragVelocityBehavior.jv_instance = new DragVelocityBehavior().jinit_DragVelocityBehavior_0();
    }

    jinit_DragVelocityBehavior_0(): DragVelocityBehavior {
        super.jinit_VelocityBehaviorBase_0();
        return this;
    }
    

    reduce(velocityProperties: BasicVelocityProperties | null, nominator: i32, denominator: i32): void {
        if (JThrowable.pending !== null) return;
        if (jnp<BasicDecimal | null>(velocityProperties!.getVelocityXBasicDecimalP()).getUnscaled() != (<i64>0)) { if (JThrowable.pending !== null) return;
            let basicDecimal: BasicDecimal | null = velocityProperties!.getVelocityXBasicDecimalP(); if (JThrowable.pending !== null) return;
            basicDecimal!.multiplyint(nominator); if (JThrowable.pending !== null) return;
            basicDecimal!.divideint(denominator); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (jnp<BasicDecimal | null>(velocityProperties!.getVelocityYBasicDecimalP()).getUnscaled() != (<i64>0)) { if (JThrowable.pending !== null) return;
            let basicDecimal: BasicDecimal | null = velocityProperties!.getVelocityYBasicDecimalP(); if (JThrowable.pending !== null) return;
            basicDecimal!.multiplyint(nominator); if (JThrowable.pending !== null) return;
            basicDecimal!.divideint(denominator); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    reduceX(velocityProperties: BasicVelocityProperties | null, nominator: i32, denominator: i32): void {
        if (JThrowable.pending !== null) return;
        let basicDecimal: BasicDecimal | null = velocityProperties!.getVelocityXBasicDecimalP(); if (JThrowable.pending !== null) return;
        if (basicDecimal!.getUnscaled() != (<i64>0)) { if (JThrowable.pending !== null) return;
            basicDecimal!.multiplyint(nominator); if (JThrowable.pending !== null) return;
            basicDecimal!.divideint(denominator); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    reduceY(velocityProperties: BasicVelocityProperties | null, nominator: i32, denominator: i32): void {
        if (JThrowable.pending !== null) return;
        if (jnp<BasicDecimal | null>(velocityProperties!.getVelocityYBasicDecimalP()).getUnscaled() != (<i64>0)) { if (JThrowable.pending !== null) return;
            let basicDecimal: BasicDecimal | null = velocityProperties!.getVelocityYBasicDecimalP(); if (JThrowable.pending !== null) return;
            basicDecimal!.multiplyint(nominator); if (JThrowable.pending !== null) return;
            basicDecimal!.divideint(denominator); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

