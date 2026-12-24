/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.layer.building
// import org.allbinary.game.combat.damage.DamageFloaters
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.game.tracking.TrackingEventHandler
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class SimulatedBuildingPropertiesFactory extends BuildingPropertiesFactory {

    jclassName(): string {
        return "org.allbinary.game.layer.building.SimulatedBuildingPropertiesFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SimulatedBuildingPropertiesFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SimulatedBuildingPropertiesFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SimulatedBuildingPropertiesFactory.jclinitDone = true;
        SimulatedBuildingPropertiesFactory.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: SimulatedBuildingPropertiesFactory | null = null;
    static get instanceC(): SimulatedBuildingPropertiesFactory | null {
        SimulatedBuildingPropertiesFactory.jclinit();
        return SimulatedBuildingPropertiesFactory.jv_instanceC;
    }
    static set instanceC(value: SimulatedBuildingPropertiesFactory | null) {
        SimulatedBuildingPropertiesFactory.jclinit();
        SimulatedBuildingPropertiesFactory.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        SimulatedBuildingPropertiesFactory.jv_instanceC = new SimulatedBuildingPropertiesFactory().jinit_SimulatedBuildingPropertiesFactory_0();
    }

    jinit_SimulatedBuildingPropertiesFactory_0(): SimulatedBuildingPropertiesFactory {
        super.jinit_BuildingPropertiesFactory_0();
        return this;
    }
    

    static getInstance(): SimulatedBuildingPropertiesFactory | null {
        return SimulatedBuildingPropertiesFactory.instanceC;
    }
    

    getEfficiencyPerLevel(buildingLayer: BuildingLayer | null): i32 {
        return 0;
    }
    

    getDamageFloaters(buildingLayer: BuildingLayer | null): DamageFloaters | null {
        if (JThrowable.pending !== null) return null;
        let damageFloaters: DamageFloaters | null = DamageFloaters.getInstance(); if (JThrowable.pending !== null) return null;
        this.damageFloatersPaintableInterface = damageFloaters;
        return damageFloaters;
    }
    

    getHealthBar(buildingLayer: BuildingLayer | null): Paintable | null {
        if (JThrowable.pending !== null) return null;
        return NullPaintable.getInstance();
    }
    

    getHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StdUtil | null>(StdUtil.getInstance()).NULL_TABLE;
    }
    

    getTrackingEvent(buildingLayer: BuildingLayer | null): TrackingEvent | null {
        if (JThrowable.pending !== null) return null;
        return new TrackingEvent().jinit_TrackingEvent_1(TrackingEventHandler.getInstance());
    }
}

