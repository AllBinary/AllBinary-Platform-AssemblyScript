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

@global export class GyroSensorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.gyro.GyroSensorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GyroSensorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GyroSensorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GyroSensorFactory.jclinitDone = true;
        GyroSensorFactory.jclinit_allBinaryGyroSensor(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_allBinaryGyroSensor: AllBinaryOrientationSensor | null = null;
    static get allBinaryGyroSensor(): AllBinaryOrientationSensor | null {
        GyroSensorFactory.jclinit();
        return GyroSensorFactory.jv_allBinaryGyroSensor;
    }
    static set allBinaryGyroSensor(value: AllBinaryOrientationSensor | null) {
        GyroSensorFactory.jclinit();
        GyroSensorFactory.jv_allBinaryGyroSensor = value;
    }
    static jclinit_allBinaryGyroSensor(): void {
        GyroSensorFactory.jv_allBinaryGyroSensor = AllBinaryOrientationSensor.NULL_ALLBINARY_ORIENTATION_SENSOR;
    }

    jinit_GyroSensorFactory_0(): GyroSensorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static init(): void {
        if (JThrowable.pending !== null) return;
        { const jt = new NoGyroSensor().jinit_NoGyroSensor_0(); if (JThrowable.pending !== null) return; GyroSensorFactory.allBinaryGyroSensor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    static getInstance(): AllBinaryOrientationSensor | null {
        return GyroSensorFactory.allBinaryGyroSensor;
    }
}

