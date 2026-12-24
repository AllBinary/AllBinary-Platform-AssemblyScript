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
// package org.allbinary.game.layer
// import org.allbinary.game.physics.FrictionProperties
// import org.allbinary.game.physics.friction.FrictionData

@global export class VehicleFrictionProperties extends FrictionProperties {

    jclassName(): string {
        return "org.allbinary.game.layer.VehicleFrictionProperties";
    }
    TIRE_FRICTION_NOMINATOR: i32 = 0;
    BRAKE_FRICTION_NOMINATOR: i32 = 0;
    AIR_FRICTION_NOMINATOR: i32 = 0;
    CRASH_FRICTION_NOMINATOR: i32 = 0;

    jfields_VehicleFrictionProperties(): void {
    
    
    
    
    }
    

    jinit_VehicleFrictionProperties_4(tireFriction: i32, brakeFriction: i32, airFriction: i32, crashFriction: i32): VehicleFrictionProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_FrictionProperties_0();
        this.jfields_VehicleFrictionProperties();
        { const jt = FrictionData.getFrictionDenominator() - tireFriction; if (JThrowable.pending !== null) return this; this.TIRE_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - brakeFriction; if (JThrowable.pending !== null) return this; this.BRAKE_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - airFriction; if (JThrowable.pending !== null) return this; this.AIR_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - crashFriction; if (JThrowable.pending !== null) return this; this.CRASH_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getTireFrictionNominator(): i32 {
        return this.TIRE_FRICTION_NOMINATOR;
    }
    

    getBrakeFrictionNominator(): i32 {
        return this.BRAKE_FRICTION_NOMINATOR;
    }
    

    getAirFrictionNominator(): i32 {
        return this.AIR_FRICTION_NOMINATOR;
    }
    

    getCrashFrictionNominator(): i32 {
        return this.CRASH_FRICTION_NOMINATOR;
    }
}

