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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.game.physics.friction.FrictionData

@global export class RaceTrackFrictionProperties extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackFrictionProperties";
    }
    ROAD_FRICTION_NOMINATOR: i32 = 0;
    GROUND_FRICTION_NOMINATOR: i32 = 0;

    jfields_RaceTrackFrictionProperties(): void {
    
    
    }
    

    jinit_RaceTrackFrictionProperties_2(roadFriction: i32, groundFriction: i32): RaceTrackFrictionProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RaceTrackFrictionProperties();
        { const jt = FrictionData.getFrictionDenominator() - roadFriction; if (JThrowable.pending !== null) return this; this.ROAD_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - groundFriction; if (JThrowable.pending !== null) return this; this.GROUND_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getRoadFrictionNominator(): i32 {
        return this.ROAD_FRICTION_NOMINATOR;
    }
    

    getGroundFrictionNominator(): i32 {
        return this.GROUND_FRICTION_NOMINATOR;
    }
}

