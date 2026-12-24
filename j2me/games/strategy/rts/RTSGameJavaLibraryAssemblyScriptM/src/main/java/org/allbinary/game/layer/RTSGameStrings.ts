/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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

@global export class RTSGameStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSGameStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSGameStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSGameStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSGameStrings.jclinitDone = true;
        RTSGameStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSGameStrings | null = null;
    static get instance(): RTSGameStrings | null {
        RTSGameStrings.jclinit();
        return RTSGameStrings.jv_instance;
    }
    static set instance(value: RTSGameStrings | null) {
        RTSGameStrings.jclinit();
        RTSGameStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSGameStrings.jv_instance = new RTSGameStrings().jinit_RTSGameStrings_0();
    }
    DRAG_TO_SPOT: string | null = null;
    NOT_YOURS: string | null = null;
    NEW_UNIT: string | null = null;
    NEW_WAYPOINT: string | null = null;
    BUILDING: string | null = null;
    UPGRADE: string | null = null;
    DOWNGRADE: string | null = null;
    NO_MONEY: string | null = null;
    SPOT_TAKEN: string | null = null;
    BUILDING_COLLISION: string | null = null;
    STRUCTURE_TO_CLOSE: string | null = null;
    MAP_EDGE: string | null = null;
    ROAD_COLLISION: string | null = null;
    SELECT_BUILD_SPOT: string | null = null;
    BUILD_ON_PATH: string | null = null;
    DRAGGABLE: string | null = null;

    jfields_RTSGameStrings(): void {
    this.DRAG_TO_SPOT = "Please Drag";
    this.NOT_YOURS = "Not Yours";
    this.NEW_UNIT = "New Unit";
    this.NEW_WAYPOINT = "New Waypoint";
    this.BUILDING = "Building";
    this.UPGRADE = "Upgrading";
    this.DOWNGRADE = "Downgrading";
    this.NO_MONEY = "Not Enough Money";
    this.SPOT_TAKEN = "Spot Taken";
    this.BUILDING_COLLISION = "Building Collision";
    this.STRUCTURE_TO_CLOSE = "Building To Close";
    this.MAP_EDGE = "Map Edge";
    this.ROAD_COLLISION = "Road Collision";
    this.SELECT_BUILD_SPOT = "Select Build Spot";
    this.BUILD_ON_PATH = "Not On Path";
    this.DRAGGABLE = "Draggable";
    }

    jinit_RTSGameStrings_0(): RTSGameStrings {
        super.jinit_JObject_0();
        this.jfields_RTSGameStrings();
        return this;
    }
    

    static getInstance(): RTSGameStrings | null {
        return RTSGameStrings.instance;
    }
}

