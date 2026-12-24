// Generated Code Do Not Modify
// package org.allbinary.physics.movement
// import org.allbinary.game.layer.AllBinaryGameLayer
// import org.allbinary.game.physics.velocity.BasicVelocityProperties
// import org.allbinary.logic.math.BasicDecimal
// import org.allbinary.logic.math.MathUtil
// import org.allbinary.logic.math.ScaleFactorFactory

@global export class PreciseConstantVelocityMovement extends BasicConstantVelocityMovement {

    jclassName(): string {
        return "org.allbinary.physics.movement.PreciseConstantVelocityMovement";
    }
    accumulatedX: i32 = 0;
    accumulatedY: i32 = 0;
    accumulatedZ: i32 = 0;
    factorValue: i32 = 0;

    jfields_PreciseConstantVelocityMovement(): void {
    this.accumulatedX = 0;
    this.accumulatedY = 0;
    this.accumulatedZ = 0;
    this.factorValue = jnp<ScaleFactorFactory | null>(ScaleFactorFactory.getInstance()).DEFAULT_SCALE_VALUE;
    }
    

    jinit_PreciseConstantVelocityMovement_2(basicDecimal: BasicDecimal | null, velocityProperties: BasicVelocityProperties | null): PreciseConstantVelocityMovement {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicConstantVelocityMovement_2(basicDecimal, velocityProperties);
        this.jfields_PreciseConstantVelocityMovement();
        return this;
    }
    

    init(speedBasicDecimal: BasicDecimal | null, angle: i32, otherAngle: i32): void {
    }
    

    process(layer: AllBinaryGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        let mathUtil: MathUtil | null = MathUtil.getInstance(); if (JThrowable.pending !== null) return;
        let velocityProperties: BasicVelocityProperties | null = this.getVelocityProperties(); if (JThrowable.pending !== null) return;
        { const jt = (<i32>(((<i64>(this.accumulatedX)) + jnp<BasicDecimal | null>(velocityProperties!.getVelocityXBasicDecimalP()).getUnscaled()))); if (JThrowable.pending !== null) return; this.accumulatedX = jt; }; if (JThrowable.pending !== null) return;
        { const jt = (<i32>(((<i64>(this.accumulatedY)) + jnp<BasicDecimal | null>(velocityProperties!.getVelocityYBasicDecimalP()).getUnscaled()))); if (JThrowable.pending !== null) return; this.accumulatedY = jt; }; if (JThrowable.pending !== null) return;
        { const jt = (<i32>(((<i64>(this.accumulatedZ)) + jnp<BasicDecimal | null>(velocityProperties!.getVelocityZBasicDecimalP()).getUnscaled()))); if (JThrowable.pending !== null) return; this.accumulatedZ = jt; }; if (JThrowable.pending !== null) return;
        layer!.moveDXYZ(jidiv(<i32>(this.accumulatedX), <i32>(this.factorValue)), jidiv(<i32>(this.accumulatedY), <i32>(this.factorValue)), jidiv(<i32>(this.accumulatedZ), <i32>(this.factorValue))); if (JThrowable.pending !== null) return;
        if (mathUtil!.abs(this.accumulatedX) > this.factorValue) { if (JThrowable.pending !== null) return;
            this.accumulatedX = 0;
        } if (JThrowable.pending !== null) return;
        if (mathUtil!.abs(this.accumulatedY) > this.factorValue) { if (JThrowable.pending !== null) return;
            this.accumulatedY = 0;
        } if (JThrowable.pending !== null) return;
        if (mathUtil!.abs(this.accumulatedZ) > this.factorValue) { if (JThrowable.pending !== null) return;
            this.accumulatedZ = 0;
        } if (JThrowable.pending !== null) return;
    }
}

