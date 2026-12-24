/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.behavior.topview
// import org.allbinary.game.physics.FrictionProperties
// import org.allbinary.game.physics.friction.FrictionData

@global export class CharacterFrictionProperties extends FrictionProperties {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.CharacterFrictionProperties";
    }
    WATER_FRICTION_NOMINATOR: i32 = 0;
    AIR_FRICTION_NOMINATOR: i32 = 0;
    COLLISION_FRICTION_NOMINATOR: i32 = 0;

    jfields_CharacterFrictionProperties(): void {
    
    
    
    }
    

    jinit_CharacterFrictionProperties_3(airFriction: i32, waterFriction: i32, collisionFriction: i32): CharacterFrictionProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_FrictionProperties_0();
        this.jfields_CharacterFrictionProperties();
        { const jt = FrictionData.getFrictionDenominator() - airFriction; if (JThrowable.pending !== null) return this; this.AIR_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - collisionFriction; if (JThrowable.pending !== null) return this; this.COLLISION_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = FrictionData.getFrictionDenominator() - waterFriction; if (JThrowable.pending !== null) return this; this.WATER_FRICTION_NOMINATOR = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getWATER_FRICTION_NOMINATOR(): i32 {
        return this.WATER_FRICTION_NOMINATOR;
    }
    

    getAIR_FRICTION_NOMINATOR(): i32 {
        return this.AIR_FRICTION_NOMINATOR;
    }
    

    getCOLLISION_FRICTION_NOMINATOR(): i32 {
        return this.COLLISION_FRICTION_NOMINATOR;
    }
}

