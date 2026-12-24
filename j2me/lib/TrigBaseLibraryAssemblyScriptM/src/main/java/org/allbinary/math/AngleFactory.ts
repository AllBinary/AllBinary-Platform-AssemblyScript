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
// package org.allbinary.math
// import jsinterop.annotations.JsType
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonPhoneStrings
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor
// import jsinterop.annotations.JsProperty

@global export class AngleFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.math.AngleFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AngleFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AngleFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AngleFactory.jclinitDone = true;
        AngleFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AngleFactory | null = null;
    static get instance(): AngleFactory | null {
        AngleFactory.jclinit();
        return AngleFactory.jv_instance;
    }
    static set instance(value: AngleFactory | null) {
        AngleFactory.jclinit();
        AngleFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        AngleFactory.jv_instance = new AngleFactory().jinit_AngleFactory_0();
    }
    logUtil: LogUtil | null = null;
    TOTAL_ANGLE: i16 = 0;
    QUARTER_TOTAL_ANGLE: i16 = 0;
    angleArray: StaticArray<Angle | null> | null = null;
    NEGATIVE_ONE: i16 = 0;
    NOT_ANGLE: NamedAngle | null = null;
    DOWN: NamedAngle | null = null;
    UP: NamedAngle | null = null;
    LEFT: NamedAngle | null = null;
    RIGHT: NamedAngle | null = null;
    frameUtil: FrameUtil | null = null;

    jfields_AngleFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.TOTAL_ANGLE = 360;
    this.QUARTER_TOTAL_ANGLE = 90;
    this.angleArray = new StaticArray<Angle | null>((<i32>(this.TOTAL_ANGLE)));
    this.NEGATIVE_ONE = (<i16>(-1));
    this.NOT_ANGLE = new NamedAngle().jinit_NamedAngle_2(this.NEGATIVE_ONE, jnp<CommonStrings | null>(CommonStrings.getInstance()).EMPTY);
    
    
    
    
    this.frameUtil = FrameUtil.getInstance();
    }
    

    static getInstance(): AngleFactory | null {
        return AngleFactory.instance;
    }
    

    jinit_AngleFactory_0(): AngleFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AngleFactory();
        let commonPhoneStrings: CommonPhoneStrings | null = CommonPhoneStrings.getInstance(); if (JThrowable.pending !== null) return this;
        let total: i16 = (<i16>(this.angleArray!.length));
        { const jt = new NamedAngle().jinit_NamedAngle_2((<i16>(0)), commonPhoneStrings!.UP); if (JThrowable.pending !== null) return this; this.UP = jt; }; if (JThrowable.pending !== null) return this;
        JArrays.put(this.angleArray, 0, this.UP); if (JThrowable.pending !== null) return this;
        for (let index: i32 = 1; index < 90; index++) {
            JArrays.put(this.angleArray, index, new Angle().jinit_Angle_1((<i16>(index)))); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        { const jt = new NamedAngle().jinit_NamedAngle_2((<i16>(90)), commonPhoneStrings!.RIGHT); if (JThrowable.pending !== null) return this; this.RIGHT = jt; }; if (JThrowable.pending !== null) return this;
        JArrays.put(this.angleArray, 90, this.RIGHT); if (JThrowable.pending !== null) return this;
        for (let index: i32 = 91; index < 180; index++) {
            JArrays.put(this.angleArray, index, new Angle().jinit_Angle_1((<i16>(index)))); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        { const jt = new NamedAngle().jinit_NamedAngle_2((<i16>(180)), commonPhoneStrings!.DOWN); if (JThrowable.pending !== null) return this; this.DOWN = jt; }; if (JThrowable.pending !== null) return this;
        JArrays.put(this.angleArray, 180, this.DOWN); if (JThrowable.pending !== null) return this;
        for (let index: i32 = 181; index < 270; index++) {
            JArrays.put(this.angleArray, index, new Angle().jinit_Angle_1((<i16>(index)))); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        { const jt = new NamedAngle().jinit_NamedAngle_2((<i16>(270)), commonPhoneStrings!.LEFT); if (JThrowable.pending !== null) return this; this.LEFT = jt; }; if (JThrowable.pending !== null) return this;
        JArrays.put(this.angleArray, 270, this.LEFT); if (JThrowable.pending !== null) return this;
        for (let index: i32 = 271; index < (<i32>(total)); index++) {
            JArrays.put(this.angleArray, index, new Angle().jinit_Angle_1((<i16>(index)))); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getAt(index: i32): Angle | null {
        if (JThrowable.pending !== null) return null;
        let adjustedIndex: i32 = this.frameUtil!.adjustAngleToFrameAngle(index); if (JThrowable.pending !== null) return null;
        return JArrays.get(this.angleArray, adjustedIndex);
    }
    

    getClosestDirection(angle: i32): Angle | null {
        if (JThrowable.pending !== null) return null;
        if ((angle >= 315 && angle < 360) || (angle >= 0 && angle < 45)) {
            return this.UP;
        } else if (angle >= 45 && angle < 135) {
            return this.RIGHT;
        } else if (angle >= 135 && angle < 225) {
            return this.DOWN;
        } else if (angle >= 225 && angle < 315) {
            return this.LEFT;
        }
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGeneralDirection(): Angle | null {
        return this.NOT_ANGLE;
    }
    

    static main(args: StaticArray<string | null> | null): void {
        if (JThrowable.pending !== null) return;
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        let angleFactory: AngleFactory | null = AngleFactory.getInstance(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < 360; index++) {
            jnp<StringMaker | null>(jnp<StringMaker | null>(jnp<StringMaker | null>(stringMaker!.appendint(index)).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).FORWARD_SLASH)).appendshort(jnp<Angle | null>(angleFactory!.getClosestDirection(index)).getValue())).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).NEW_LINE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp<LogUtil | null>(LogUtil.getInstance()).putF(JObject.jtoString(stringMaker), "main", "main"); if (JThrowable.pending !== null) return;
    }
}

