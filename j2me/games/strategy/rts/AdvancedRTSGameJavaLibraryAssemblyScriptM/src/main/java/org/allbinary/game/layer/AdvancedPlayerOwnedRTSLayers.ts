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
// package org.allbinary.game.layer
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class AdvancedPlayerOwnedRTSLayers extends PlayerOwnedRTSLayers {

    jclassName(): string {
        return "org.allbinary.game.layer.AdvancedPlayerOwnedRTSLayers";
    }
    unitsList: BasicArrayList | null = null;
    waypointsList: BasicArrayList | null = null;
    buildingList: BasicArrayList | null = null;
    baseList: BasicArrayList | null = null;
    garrisonList: BasicArrayList | null = null;
    houseList: BasicArrayList | null = null;
    labList: BasicArrayList | null = null;
    factoryList: BasicArrayList | null = null;

    jfields_AdvancedPlayerOwnedRTSLayers(): void {
    this.unitsList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.waypointsList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.buildingList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.baseList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.garrisonList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.houseList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.labList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.factoryList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_AdvancedPlayerOwnedRTSLayers_0(): AdvancedPlayerOwnedRTSLayers {
        super.jinit_PlayerOwnedRTSLayers_0();
        this.jfields_AdvancedPlayerOwnedRTSLayers();
        return this;
    }
    

    addUnit(rtsLayer: RTSLayer | null): void {
        this.unitsList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addWaypoint(rtsLayer: RTSLayer | null): void {
        this.waypointsList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addBase(rtsLayer: RTSLayer | null): void {
        this.baseList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.buildingList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addGarrison(rtsLayer: RTSLayer | null): void {
        this.garrisonList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.buildingList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addHouse(rtsLayer: RTSLayer | null): void {
        this.houseList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.buildingList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addLab(rtsLayer: RTSLayer | null): void {
        this.labList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.buildingList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    addFactory(rtsLayer: RTSLayer | null): void {
        this.factoryList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.buildingList!.add(rtsLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.add(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    removeUnit(gameLayer: AllBinaryGameLayer | null): void {
        this.unitsList!.remove(gameLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.remove(gameLayer); if (JThrowable.pending !== null) return;
    }
    

    removeWaypoint(gameLayer: AllBinaryGameLayer | null): void {
        this.waypointsList!.remove(gameLayer); if (JThrowable.pending !== null) return;
        this.rtsLayerList!.remove(gameLayer); if (JThrowable.pending !== null) return;
    }
    

    getUnitsList(): BasicArrayList | null {
        return this.unitsList;
    }
    

    getWaypointsList(): BasicArrayList | null {
        return this.waypointsList;
    }
    

    getBaseList(): BasicArrayList | null {
        return this.baseList;
    }
    

    getGarrisonList(): BasicArrayList | null {
        return this.garrisonList;
    }
    

    getHouseList(): BasicArrayList | null {
        return this.houseList;
    }
    

    getLabList(): BasicArrayList | null {
        return this.labList;
    }
    

    getFactoryList(): BasicArrayList | null {
        return this.factoryList;
    }
    

    getTotalBuildings(): i32 {
        return this.baseList!.size() + this.garrisonList!.size() + this.houseList!.size() + this.labList!.size() + this.factoryList!.size();
    }
    

    removeBuilding(layerInterface: AllBinaryGameLayer | null): void {
        this.buildingList!.add(layerInterface); if (JThrowable.pending !== null) return;
        if (this.getBaseList()!.remove(layerInterface)) {
            this.rtsLayerList!.remove(layerInterface); if (JThrowable.pending !== null) return;
        } else if (this.getFactoryList()!.remove(layerInterface)) {
            this.rtsLayerList!.remove(layerInterface); if (JThrowable.pending !== null) return;
        } else if (this.getGarrisonList()!.remove(layerInterface)) {
            this.rtsLayerList!.remove(layerInterface); if (JThrowable.pending !== null) return;
        } else if (this.getLabList()!.remove(layerInterface)) {
            this.rtsLayerList!.remove(layerInterface); if (JThrowable.pending !== null) return;
        } else if (this.getHouseList()!.remove(layerInterface)) {
            this.rtsLayerList!.remove(layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    toString(): string | null {
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(super.toString()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Bases: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getBaseList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Factory: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getFactoryList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Garrison: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getGarrisonList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Labs: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getLabList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Houses: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getHouseList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Waypoints: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getWaypointsList()!.size()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Units: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getUnitsList()!.size()); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    getBuildingList(): BasicArrayList | null {
        return this.buildingList;
    }
}

