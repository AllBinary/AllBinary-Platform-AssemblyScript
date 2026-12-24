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
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory

@global export class RaceTrackGeographicMapCellTypeFactory extends GeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackGeographicMapCellTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackGeographicMapCellTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackGeographicMapCellTypeFactory.jclinitDone = true;
        RaceTrackGeographicMapCellTypeFactory.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: RaceTrackGeographicMapCellTypeFactory | null = null;
    static get instanceC(): RaceTrackGeographicMapCellTypeFactory | null {
        RaceTrackGeographicMapCellTypeFactory.jclinit();
        return RaceTrackGeographicMapCellTypeFactory.jv_instanceC;
    }
    static set instanceC(value: RaceTrackGeographicMapCellTypeFactory | null) {
        RaceTrackGeographicMapCellTypeFactory.jclinit();
        RaceTrackGeographicMapCellTypeFactory.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        RaceTrackGeographicMapCellTypeFactory.jv_instanceC = new RaceTrackGeographicMapCellTypeFactory().jinit_RaceTrackGeographicMapCellTypeFactory_0();
    }
    EMPTY_CELL_TYPE: GeographicMapCellType | null = null;
    EASY_CELL_TYPE: GeographicMapCellType | null = null;
    BOTTOM_LEFT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    BOTTOM_RIGHT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    TOP_LEFT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    TOP_RIGHT_TURN_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    VERTICAL_STRAIGHT_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    START_LINE_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    DEFAULT_FINISH_LINE_ROAD_CELL_TYPE: RaceTrackGeographicMapCellType | null = null;
    FINISH_LINE_ROAD_CELL_TYPE: GeographicMapCellType | null = null;

    jfields_RaceTrackGeographicMapCellTypeFactory(): void {
    this.EMPTY_CELL_TYPE = new GeographicMapCellType().jinit_GeographicMapCellType_2(0, -1);
    this.EASY_CELL_TYPE = this.EMPTY_CELL_TYPE;
    
    
    
    
    
    
    
    
    this.FINISH_LINE_ROAD_CELL_TYPE = GeographicMapCellType.NULL_GEOGRAPHIC_MAP_CELL_TYPE;
    }
    

    static getInstance(): RaceTrackGeographicMapCellTypeFactory | null {
        return RaceTrackGeographicMapCellTypeFactory.instanceC;
    }
    

    jinit_RaceTrackGeographicMapCellTypeFactory_0(): RaceTrackGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellTypeFactory_0();
        this.jfields_RaceTrackGeographicMapCellTypeFactory();
        let raceTrackGeographicMapCellTypes: RaceTrackGeographicMapCellTypes | null = RaceTrackGeographicMapCellTypes.getInstance(); if (JThrowable.pending !== null) return this;
        this.BOTTOM_LEFT_TURN_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.BOTTOM_LEFT_TURN_ROAD_CELL_TYPE;
        this.BOTTOM_RIGHT_TURN_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.BOTTOM_RIGHT_TURN_ROAD_CELL_TYPE;
        this.TOP_LEFT_TURN_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.TOP_LEFT_TURN_ROAD_CELL_TYPE;
        this.TOP_RIGHT_TURN_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.TOP_RIGHT_TURN_ROAD_CELL_TYPE;
        this.HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE;
        this.VERTICAL_STRAIGHT_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.VERTICAL_STRAIGHT_ROAD_CELL_TYPE;
        this.START_LINE_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.START_LINE_ROAD_CELL_TYPE;
        this.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE = raceTrackGeographicMapCellTypes!.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE;
        return this;
    }
    

    getStartType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.START_LINE_ROAD_CELL_TYPE!.getType();
    }
    

    getEndType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.FINISH_LINE_ROAD_CELL_TYPE!.getType();
    }
    

    getEmptyType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.EMPTY_CELL_TYPE!.getType();
    }
    

    isPath(cellType: GeographicMapCellType | null): bool {
        if (cellType != this.EMPTY_CELL_TYPE && cellType != this.EASY_CELL_TYPE) {
            return true;
        }
        return false;
    }
}

