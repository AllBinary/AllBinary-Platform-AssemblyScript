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
    @lazy static jv_instanceC: SimulatedBuildingPropertiesFactory | null = null;
    @lazy static js_instanceC: bool = false;
    static get instanceC(): SimulatedBuildingPropertiesFactory | null {
        if (!SimulatedBuildingPropertiesFactory.js_instanceC) {
            SimulatedBuildingPropertiesFactory.js_instanceC = true;
            SimulatedBuildingPropertiesFactory.jv_instanceC = new SimulatedBuildingPropertiesFactory().jinit_SimulatedBuildingPropertiesFactory_0();
        }
        return SimulatedBuildingPropertiesFactory.jv_instanceC;
    }
    static set instanceC(value: SimulatedBuildingPropertiesFactory | null) {
        SimulatedBuildingPropertiesFactory.js_instanceC = true;
        SimulatedBuildingPropertiesFactory.jv_instanceC = value;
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
        let damageFloaters: DamageFloaters | null = DamageFloaters.getInstance(); if (JThrowable.pending !== null) return null;
        this.damageFloatersPaintableInterface = damageFloaters;
        return damageFloaters;
    }
    

    getHealthBar(buildingLayer: BuildingLayer | null): Paintable | null {
        return NullPaintable.getInstance();
    }
    

    getHashtable(): ABHashtable | null {
        return StdUtil.getInstance()!.NULL_TABLE;
    }
    

    getTrackingEvent(buildingLayer: BuildingLayer | null): TrackingEvent | null {
        return new TrackingEvent().jinit_TrackingEvent_1(TrackingEventHandler.getInstance());
    }
}

