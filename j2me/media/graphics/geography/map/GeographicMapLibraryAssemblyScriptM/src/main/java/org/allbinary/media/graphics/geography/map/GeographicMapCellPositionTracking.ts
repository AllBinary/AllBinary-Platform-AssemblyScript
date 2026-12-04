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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvasInterface
// import org.allbinary.layer.AllBinaryLayer

@global export class GeographicMapCellPositionTracking extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellPositionTracking";
    }
    currentGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    previousGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    newGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    currentCellType: GeographicMapCellType | null = null;

    jfields_GeographicMapCellPositionTracking(): void {
    this.currentGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.previousGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.newGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.currentCellType = GeographicMapCellType.NULL_GEOGRAPHIC_MAP_CELL_TYPE;
    }
    

    jinit_GeographicMapCellPositionTracking_0(): GeographicMapCellPositionTracking {
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellPositionTracking();
        return this;
    }
    

    getCurrentOverCellType(geographicMap: BasicGeographicMap | null): GeographicMapCellType | null {
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.currentGeographicMapCellPosition;
        if (geographicMapCellPosition != this.previousGeographicMapCellPosition) {
            this.currentCellType = geographicMap!.getCellTypeAt(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.currentCellType;
    }
    

    updateStart(gameCanvasInterface: AllBinaryGameCanvasInterface | null, layer: AllBinaryLayer | null): bool {
        if (changetype<Object | null>(gameCanvasInterface) != changetype<Object | null>(SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION)) {
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(gameCanvasInterface!.getLayerManager()); if (JThrowable.pending !== null) return false;
            let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return false;
            this.newGeographicMapCellPosition = geographicMapInterface!.getCellPositionAtXY(layer!.getXP() + layer!.getHalfWidth(), layer!.getYP() + layer!.getHalfHeight()); if (JThrowable.pending !== null) return false;
            if (this.newGeographicMapCellPosition != this.currentGeographicMapCellPosition) {
                this.currentGeographicMapCellPosition = this.newGeographicMapCellPosition;
                return true;
            }
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    updateEnd(): bool {
        if (this.currentGeographicMapCellPosition != this.previousGeographicMapCellPosition) {
            this.previousGeographicMapCellPosition = this.currentGeographicMapCellPosition;
            return true;
        }
        return false;
    }
    

    getPreviousGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.previousGeographicMapCellPosition;
    }
    

    getCurrentGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.currentGeographicMapCellPosition;
    }
}

