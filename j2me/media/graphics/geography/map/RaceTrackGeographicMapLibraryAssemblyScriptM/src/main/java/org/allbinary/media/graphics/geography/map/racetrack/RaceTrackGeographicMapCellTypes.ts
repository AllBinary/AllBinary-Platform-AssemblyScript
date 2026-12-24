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

@global export class RaceTrackGeographicMapCellTypes extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypes";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackGeographicMapCellTypes.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackGeographicMapCellTypes.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackGeographicMapCellTypes.jclinitDone = true;
        RaceTrackGeographicMapCellTypes.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RaceTrackGeographicMapCellTypes | null = null;
    static get instance(): RaceTrackGeographicMapCellTypes | null {
        RaceTrackGeographicMapCellTypes.jclinit();
        return RaceTrackGeographicMapCellTypes.jv_instance;
    }
    static set instance(value: RaceTrackGeographicMapCellTypes | null) {
        RaceTrackGeographicMapCellTypes.jclinit();
        RaceTrackGeographicMapCellTypes.jv_instance = value;
    }
    static jclinit_instance(): void {
        RaceTrackGeographicMapCellTypes.jv_instance = new RaceTrackGeographicMapCellTypes().jinit_RaceTrackGeographicMapCellTypes_0();
    }
    BOTTOM_LEFT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    BOTTOM_RIGHT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    TOP_LEFT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    TOP_RIGHT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    VERTICAL_STRAIGHT_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    START_LINE_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    DEFAULT_FINISH_LINE_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;

    jfields_RaceTrackGeographicMapCellTypes(): void {
    
    
    
    
    
    
    
    
    }
    

    static getInstance(): RaceTrackGeographicMapCellTypes | null {
        return RaceTrackGeographicMapCellTypes.instance;
    }
    

    jinit_RaceTrackGeographicMapCellTypes_0(): RaceTrackGeographicMapCellTypes {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RaceTrackGeographicMapCellTypes();
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Bottom Left Turn", 1, 1, 0); if (JThrowable.pending !== null) return this; this.BOTTOM_LEFT_TURN_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Bottom Right Turn", 2, 1, 0); if (JThrowable.pending !== null) return this; this.BOTTOM_RIGHT_TURN_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Top Left Turn", 3, 1, 0); if (JThrowable.pending !== null) return this; this.TOP_LEFT_TURN_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Top Right Turne", 4, 1, 0); if (JThrowable.pending !== null) return this; this.TOP_RIGHT_TURN_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Horizontal Straight", 5, 1, 0); if (JThrowable.pending !== null) return this; this.HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Vertical Straight", 6, 1, 0); if (JThrowable.pending !== null) return this; this.VERTICAL_STRAIGHT_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Start Line", 7, 1, 0); if (JThrowable.pending !== null) return this; this.START_LINE_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Finish Line", 8, 1, 0); if (JThrowable.pending !== null) return this; this.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

