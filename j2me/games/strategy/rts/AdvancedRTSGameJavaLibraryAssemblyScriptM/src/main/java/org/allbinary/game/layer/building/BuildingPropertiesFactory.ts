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
// import org.allbinary.game.combat.damage.PtsDamageFloaters
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.game.graphics.hud.BasicHudFactory
// import org.allbinary.game.health.HealthBar
// import org.allbinary.game.health.HealthBarTwodAnimation
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class BuildingPropertiesFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.building.BuildingPropertiesFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BuildingPropertiesFactory.jclinitDone) return;
        BuildingPropertiesFactory.jclinitDone = true;
        BuildingPropertiesFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BuildingPropertiesFactory | null = null;
    static get instance(): BuildingPropertiesFactory | null {
        BuildingPropertiesFactory.jclinit();
        return BuildingPropertiesFactory.jv_instance;
    }
    static set instance(value: BuildingPropertiesFactory | null) {
        BuildingPropertiesFactory.jclinit();
        BuildingPropertiesFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        BuildingPropertiesFactory.jv_instance = new BuildingPropertiesFactory().jinit_BuildingPropertiesFactory_0();
    }
    damageFloatersPaintableInterface: Paintable | null = null;

    jfields_BuildingPropertiesFactory(): void {
    this.damageFloatersPaintableInterface = NullPaintable.getInstance();
    }

    jinit_BuildingPropertiesFactory_0(): BuildingPropertiesFactory {
        super.jinit_JObject_0();
        this.jfields_BuildingPropertiesFactory();
        return this;
    }
    

    static getInstance(): BuildingPropertiesFactory | null {
        return BuildingPropertiesFactory.instance;
    }
    

    getEfficiencyPerLevel(buildingLayer: BuildingLayer | null): i32 {
        return 10000 / buildingLayer!.getMaxLevel() + 10000 % buildingLayer!.getMaxLevel();
    }
    

    getDamageFloaters(buildingLayer: BuildingLayer | null): DamageFloaters | null {
        let damageFloaters: DamageFloaters | null = DamageFloaters.getInstance(); if (JThrowable.pending !== null) return null;
        if (Features.getInstance()!.isFeature(GameFeatureFactory.getInstance()!.DAMAGE_FLOATERS)) {
            damageFloaters = new PtsDamageFloaters().jinit_PtsDamageFloaters_1(buildingLayer); if (JThrowable.pending !== null) return null;
            this.damageFloatersPaintableInterface = damageFloaters;
        } else {
            damageFloaters = new DamageFloaters().jinit_DamageFloaters_0(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return damageFloaters;
    }
    

    getHealthBar(buildingLayer: BuildingLayer | null): Paintable | null {
        let healthBar: Paintable | null = NullPaintable.getInstance(); if (JThrowable.pending !== null) return null;
        if (Features.getInstance()!.isFeature(GameFeatureFactory.getInstance()!.HEALTH_BARS)) {
            healthBar = new HealthBar().jinit_HealthBar_4(buildingLayer, buildingLayer!.getHealthInterface(), new HealthBarTwodAnimation().jinit_HealthBarTwodAnimation_2(changetype<AllBinaryLayer | null>(buildingLayer), BasicHudFactory.getInstance()!.BOTTOMLEFT), -1); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return healthBar;
    }
    

    getHashtable(): ABHashtable | null {
        return StdUtil.getInstance()!.createHashtable();
    }
    

    getTrackingEvent(buildingLayer: BuildingLayer | null): TrackingEvent | null {
        return new TrackingEvent().jinit_TrackingEvent_1(buildingLayer);
    }
}

