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
// package org.allbinary.game.terrain
// import org.allbinary.math.Angle
// import org.allbinary.math.AngleFactory

@global export class BasicTerrainInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.game.terrain.BasicTerrainInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicTerrainInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicTerrainInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicTerrainInfo.jclinitDone = true;
        BasicTerrainInfo.jclinit_NULL_BASIC_TERRAIN_INFO(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_BASIC_TERRAIN_INFO: BasicTerrainInfo | null = null;
    static get NULL_BASIC_TERRAIN_INFO(): BasicTerrainInfo | null {
        BasicTerrainInfo.jclinit();
        return BasicTerrainInfo.jv_NULL_BASIC_TERRAIN_INFO;
    }
    static set NULL_BASIC_TERRAIN_INFO(value: BasicTerrainInfo | null) {
        BasicTerrainInfo.jclinit();
        BasicTerrainInfo.jv_NULL_BASIC_TERRAIN_INFO = value;
    }
    static jclinit_NULL_BASIC_TERRAIN_INFO(): void {
        BasicTerrainInfo.jv_NULL_BASIC_TERRAIN_INFO = new BasicTerrainInfo().jinit_BasicTerrainInfo_1(jnp<AngleFactory | null>(AngleFactory.getInstance()).NOT_ANGLE);
    }
    angle: Angle | null = null;

    jfields_BasicTerrainInfo(): void {
    
    }
    

    jinit_BasicTerrainInfo_1(angle: Angle | null): BasicTerrainInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicTerrainInfo();
        this.angle = angle;
        return this;
    }
    

    getAngle(): Angle | null {
        return this.angle;
    }
    

    setAngle(angle: Angle | null): void {
        if (JThrowable.pending !== null) return;
        this.angle = angle;
    }
}

