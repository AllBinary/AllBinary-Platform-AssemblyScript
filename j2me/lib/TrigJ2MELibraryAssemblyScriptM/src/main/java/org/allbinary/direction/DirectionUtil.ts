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
// package org.allbinary.direction
// import org.allbinary.math.Angle
// import org.allbinary.math.AngleFactory

@global export class DirectionUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.direction.DirectionUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DirectionUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); DirectionUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DirectionUtil.jclinitDone = true;
        DirectionUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DirectionUtil | null = null;
    static get instance(): DirectionUtil | null {
        DirectionUtil.jclinit();
        return DirectionUtil.jv_instance;
    }
    static set instance(value: DirectionUtil | null) {
        DirectionUtil.jclinit();
        DirectionUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        DirectionUtil.jv_instance = new DirectionUtil().jinit_DirectionUtil_0();
    }
    directionArray: StaticArray<Angle | null> | null = null;
    directionArray2: StaticArray<Angle | null> | null = null;

    jfields_DirectionUtil(): void {
    this.directionArray = new StaticArray<Angle | null>(10);
    this.directionArray2 = new StaticArray<Angle | null>(10);
    }
    

    static getInstance(): DirectionUtil | null {
        return DirectionUtil.instance;
    }
    

    jinit_DirectionUtil_0(): DirectionUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_DirectionUtil();
        let angleFactory: AngleFactory | null = AngleFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let directionFactory: DirectionFactory | null = DirectionFactory.getInstance(); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray, directionFactory!.LEFT!.getValue(), angleFactory!.LEFT); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray, directionFactory!.RIGHT!.getValue(), angleFactory!.RIGHT); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray, directionFactory!.UP!.getValue(), angleFactory!.UP); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray, directionFactory!.DOWN!.getValue(), angleFactory!.DOWN); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray2, directionFactory!.LEFT!.getValue(), angleFactory!.LEFT); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray2, directionFactory!.RIGHT!.getValue(), angleFactory!.RIGHT); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray2, directionFactory!.UP!.getValue(), angleFactory!.UP); if (JThrowable.pending !== null) return this;
        JArrays.put(this.directionArray2, directionFactory!.DOWN!.getValue(), angleFactory!.DOWN); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getAngle(direction: Direction | null): Angle | null {
        if (JThrowable.pending !== null) return null;
        return JArrays.get(this.directionArray2, direction!.getValue());
    }
    

    getFrameAngle(direction: Direction | null): Angle | null {
        if (JThrowable.pending !== null) return null;
        return JArrays.get(this.directionArray, direction!.getValue());
    }
}

