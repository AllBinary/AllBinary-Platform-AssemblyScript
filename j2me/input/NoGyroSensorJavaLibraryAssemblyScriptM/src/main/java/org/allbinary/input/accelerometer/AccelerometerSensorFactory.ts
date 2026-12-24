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
// package org.allbinary.input.accelerometer
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.SensorFeatureFactory
// import org.allbinary.input.gyro.AllBinaryOrientationSensor

@global export class AccelerometerSensorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.accelerometer.AccelerometerSensorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AccelerometerSensorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AccelerometerSensorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AccelerometerSensorFactory.jclinitDone = true;
        AccelerometerSensorFactory.jclinit_allBinaryAccelerometerSensor(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_allBinaryAccelerometerSensor: AllBinaryOrientationSensor | null = null;
    static get allBinaryAccelerometerSensor(): AllBinaryOrientationSensor | null {
        AccelerometerSensorFactory.jclinit();
        return AccelerometerSensorFactory.jv_allBinaryAccelerometerSensor;
    }
    static set allBinaryAccelerometerSensor(value: AllBinaryOrientationSensor | null) {
        AccelerometerSensorFactory.jclinit();
        AccelerometerSensorFactory.jv_allBinaryAccelerometerSensor = value;
    }
    static jclinit_allBinaryAccelerometerSensor(): void {
        AccelerometerSensorFactory.jv_allBinaryAccelerometerSensor = AllBinaryOrientationSensor.NULL_ALLBINARY_ORIENTATION_SENSOR;
    }

    jinit_AccelerometerSensorFactory_0(): AccelerometerSensorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static init(): void {
        if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let sensorFeatureFactory: SensorFeatureFactory | null = SensorFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (features!.isFeature(sensorFeatureFactory!.ORIENTATION_SENSORS)) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("No Orientation Sensors")); return; }
        } else { if (JThrowable.pending !== null) return; if (features!.isFeature(sensorFeatureFactory!.SIMULATED_ORIENTATION_SENSORS)) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("No Simulation Sensors")); return; }
        } else { if (JThrowable.pending !== null) return; if (features!.isFeature(sensorFeatureFactory!.NO_ORIENTATION)) { if (JThrowable.pending !== null) return;
            { const jt = new NoAccelerometerSensor().jinit_NoAccelerometerSensor_0(); if (JThrowable.pending !== null) return; AccelerometerSensorFactory.allBinaryAccelerometerSensor = jt; }; if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("Not Such SensorFeature")); return; }
        } } } if (JThrowable.pending !== null) return;
    }
    

    static getInstance(): AllBinaryOrientationSensor | null {
        return AccelerometerSensorFactory.allBinaryAccelerometerSensor;
    }
}

