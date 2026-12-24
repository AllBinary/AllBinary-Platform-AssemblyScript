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
// package org.allbinary.input.gyro
// import org.allbinary.game.input.CompleteMotionGestureInputEventListenerInterface
// import org.allbinary.game.input.motion.action.NoCompleteMotionGestureInputEventListener
// import org.allbinary.input.AllBinarySensor
// import org.allbinary.logic.math.Orientation
// import org.allbinary.logic.math.PrimitiveFloatUtil

@global export class AllBinaryOrientationSensor extends AllBinarySensor {

    jclassName(): string {
        return "org.allbinary.input.gyro.AllBinaryOrientationSensor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryOrientationSensor.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryOrientationSensor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryOrientationSensor.jclinitDone = true;
        AllBinaryOrientationSensor.jclinit_NULL_ALLBINARY_ORIENTATION_SENSOR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_ALLBINARY_ORIENTATION_SENSOR: AllBinaryOrientationSensor | null = null;
    static get NULL_ALLBINARY_ORIENTATION_SENSOR(): AllBinaryOrientationSensor | null {
        AllBinaryOrientationSensor.jclinit();
        return AllBinaryOrientationSensor.jv_NULL_ALLBINARY_ORIENTATION_SENSOR;
    }
    static set NULL_ALLBINARY_ORIENTATION_SENSOR(value: AllBinaryOrientationSensor | null) {
        AllBinaryOrientationSensor.jclinit();
        AllBinaryOrientationSensor.jv_NULL_ALLBINARY_ORIENTATION_SENSOR = value;
    }
    static jclinit_NULL_ALLBINARY_ORIENTATION_SENSOR(): void {
        AllBinaryOrientationSensor.jv_NULL_ALLBINARY_ORIENTATION_SENSOR = new AllBinaryOrientationSensor().jinit_AllBinaryOrientationSensor_0();
    }
    sensorDataFloatArray: StaticArray<f32> | null = null;
    listener: CompleteMotionGestureInputEventListenerInterface | null = null;

    jfields_AllBinaryOrientationSensor(): void {
    this.sensorDataFloatArray = PrimitiveFloatUtil.getArrayInstance();
    this.listener = NoCompleteMotionGestureInputEventListener.getInstance();
    }
    

    setCompleteMotionGestureInputEventListener(completeMotionGestureInputEventListenerInterface: CompleteMotionGestureInputEventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.listener = completeMotionGestureInputEventListenerInterface;
    }
    

    jinit_AllBinaryOrientationSensor_0(): AllBinaryOrientationSensor {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinarySensor_0();
        this.jfields_AllBinaryOrientationSensor();
        return this;
    }
    

    getOrientation(): Orientation | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return null; }
        return null;
    }
}

