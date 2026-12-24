/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.media.graphics.geography.map.topview

@global export class BasicTopViewGeographicMapStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.topview.BasicTopViewGeographicMapStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicTopViewGeographicMapStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicTopViewGeographicMapStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicTopViewGeographicMapStrings.jclinitDone = true;
        BasicTopViewGeographicMapStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicTopViewGeographicMapStrings | null = null;
    static get instance(): BasicTopViewGeographicMapStrings | null {
        BasicTopViewGeographicMapStrings.jclinit();
        return BasicTopViewGeographicMapStrings.jv_instance;
    }
    static set instance(value: BasicTopViewGeographicMapStrings | null) {
        BasicTopViewGeographicMapStrings.jclinit();
        BasicTopViewGeographicMapStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicTopViewGeographicMapStrings.jv_instance = new BasicTopViewGeographicMapStrings().jinit_BasicTopViewGeographicMapStrings_0();
    }
    DEFAULT: string | null = null;
    OTHER: string | null = null;
    WALL: string | null = null;
    OFF_MAP: string | null = null;
    FLOOR: string | null = null;
    DOOR: string | null = null;
    STAIRS_UP: string | null = null;
    STAIRS_DOWN: string | null = null;

    jfields_BasicTopViewGeographicMapStrings(): void {
    this.DEFAULT = "Default";
    this.OTHER = "Other";
    this.WALL = "Wall";
    this.OFF_MAP = "OffMap";
    this.FLOOR = "Floor";
    this.DOOR = "Door";
    this.STAIRS_UP = "StairsUp";
    this.STAIRS_DOWN = "StairsDown";
    }

    jinit_BasicTopViewGeographicMapStrings_0(): BasicTopViewGeographicMapStrings {
        super.jinit_JObject_0();
        this.jfields_BasicTopViewGeographicMapStrings();
        return this;
    }
    

    static getInstance(): BasicTopViewGeographicMapStrings | null {
        return BasicTopViewGeographicMapStrings.instance;
    }
}

