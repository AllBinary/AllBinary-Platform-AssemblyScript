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
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionBaseFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInterface
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory

@global export class RaceTrackGeographicMap extends BaseRaceTrackGeographicMap {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMap";
    }
    customMapGenerator: CustomMapGeneratorBase | null = null;

    jfields_RaceTrackGeographicMap(): void {
    
    }
    

    jinit_RaceTrackGeographicMap_7(raceTrackInfo: RaceTrackInfo | null, raceTrackData: RaceTrackData | null, tiledLayerFactoryInterface: AllBinaryTiledLayerFactoryInterface | null, geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null, geographicMapCellPositionBaseFactory: GeographicMapCellPositionBaseFactory | null, geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null, customMapGeneratorBaseFactory: CustomMapGeneratorBaseFactory | null): RaceTrackGeographicMap {
        if (JThrowable.pending !== null) return this;
        super.jinit_BaseRaceTrackGeographicMap_7(raceTrackInfo, raceTrackData, tiledLayerFactoryInterface!.getInstance2(raceTrackInfo, raceTrackData), new BasicGeographicMapFactory().jinit_BasicGeographicMapFactory_0()!.getInstance5(raceTrackInfo, raceTrackData, tiledLayerFactoryInterface, geographicMapCellPositionFactoryInterface, geographicMapCellTypeFactory), geographicMapCellPositionFactoryInterface, geographicMapCellPositionBaseFactory, geographicMapCellTypeFactory);
        this.jfields_RaceTrackGeographicMap(); if (JThrowable.pending !== null) return this;
        { const jt = customMapGeneratorBaseFactory!.create(this); if (JThrowable.pending !== null) return this; this.customMapGenerator = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getCustomMapGenerator(): CustomMapGeneratorBase | null {
        return this.customMapGenerator;
    }
    

    isValid(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let customMapArray: StaticArray<StaticArray<i32> | null> | null = this.customMapGenerator!.getCustomMapArray(); if (JThrowable.pending !== null) return false;
        if (geographicMapCellPosition!.getColumn() >= JArrays.lenp(JArrays.get(customMapArray, 0))) { if (JThrowable.pending !== null) return false;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return false;
            stringBuffer!.append("Column: "); if (JThrowable.pending !== null) return false;
            stringBuffer!.appendint(geographicMapCellPosition!.getColumn()); if (JThrowable.pending !== null) return false;
            stringBuffer!.append(" not in: "); if (JThrowable.pending !== null) return false;
            stringBuffer!.appendint(JArrays.lenp(JArrays.get(customMapArray, 0))); if (JThrowable.pending !== null) return false;
            this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.commonStrings!.IS_VALID); if (JThrowable.pending !== null) return false;
            if (geographicMapCellPosition!.getColumn() == JArrays.lenp(JArrays.get(customMapArray, 0))) { if (JThrowable.pending !== null) return false;
                return true;
            } else { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false; if (geographicMapCellPosition!.getRow() > customMapArray!.length) { if (JThrowable.pending !== null) return false;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return false;
            stringBuffer!.append("Row: "); if (JThrowable.pending !== null) return false;
            stringBuffer!.appendint(geographicMapCellPosition!.getRow()); if (JThrowable.pending !== null) return false;
            stringBuffer!.append(" not in: "); if (JThrowable.pending !== null) return false;
            stringBuffer!.appendint(customMapArray!.length); if (JThrowable.pending !== null) return false;
            this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.commonStrings!.IS_VALID); if (JThrowable.pending !== null) return false;
            if (geographicMapCellPosition!.getRow() == customMapArray!.length) { if (JThrowable.pending !== null) return false;
                return true;
            } else { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } } if (JThrowable.pending !== null) return false;
        return true;
    }
}

