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
// package org.allbinary.game.behavior.topview
// import org.allbinary.media.graphics.geography.map.MultiGeographicMapBehavior
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.physics.acceleration.GravityUtil
// import org.allbinary.game.physics.velocity.VelocityProperties
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory

@global export class GeographicMapTopViewGameLayerBehavior2 extends GeographicMapTopViewLayerBehavior {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.GeographicMapTopViewGameLayerBehavior2";
    }
    gravityUtil: GravityUtil | null = null;
    geographicMapBehavior: MultiGeographicMapBehavior | null = null;
    autoStepBlocks: bool = false;
    offsetY: i32 = 0;
    previousGeographicMapCellPosition: GeographicMapCellPosition | null = null;

    jfields_GeographicMapTopViewGameLayerBehavior2(): void {
    this.gravityUtil = GravityUtil.getInstance();
    this.geographicMapBehavior = new MultiGeographicMapBehavior().jinit_MultiGeographicMapBehavior_0();
    
    
    this.previousGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    jinit_GeographicMapTopViewGameLayerBehavior2_3(maxGravityActionIndex: i32, autoStepBlocks: bool, offsetY: i32): GeographicMapTopViewGameLayerBehavior2 {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapTopViewLayerBehavior_1(maxGravityActionIndex);
        this.jfields_GeographicMapTopViewGameLayerBehavior2();
        this.autoStepBlocks = autoStepBlocks;
        this.offsetY = offsetY;
        return this;
    }
    

    gravity_4(velocityProperties: VelocityProperties | null, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            this.geographicMapBehavior!.getCellTypeAt(geographicMapInterfaceArray, geographicMapCellTypeArray, geographicMapCellPosition); if (JThrowable.pending !== null) return;
            let hasSolidBlock: bool = this.hasSolidBlock(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return;
            if (!hasSolidBlock) {
                this.gravityUtil!.process(velocityProperties, this.gravityUtil!.GAME_GRAVITY_VELOCITY); if (JThrowable.pending !== null) return;
                velocityProperties!.limitXYToForwardAndReverseMaxVelocity(); if (JThrowable.pending !== null) return;
                this.gravity(); if (JThrowable.pending !== null) return;
            } else {
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getPositionTopLeft(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP() + -x; if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + -y; if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getPositionTopRight(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP() + -x + layer!.getWidth(); if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + -y; if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getPositionBottomLeft(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP() + -x; if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + -y + layer!.getHeight(); if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getPositionBottomRight(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP() + -x + layer!.getWidth(); if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + -y + layer!.getHeight(); if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getLeftPosition(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP(); if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + layer!.getHeight(); if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getRightPosition(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, layer: AllBinaryLayer | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let xCellPosition: i32 = layer!.getXP() + layer!.getWidth(); if (JThrowable.pending !== null) return null;
        let yCellPosition: i32 = layer!.getYP() + layer!.getHeight(); if (JThrowable.pending !== null) return null;
        return jnp(JArrays.get(geographicMapInterfaceArray, 0)).getCellPositionAtXYNoThrow(xCellPosition, yCellPosition);
    }
    

    getGeographicMapCellPositionIfNotSolidBlockOrOffMapLocation(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapCellPosition: GeographicMapCellPosition | null = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        let topLeftGeographicMapCellPosition: GeographicMapCellPosition | null = this.getPositionTopLeft(geographicMapInterfaceArray, layer, x, y); if (JThrowable.pending !== null) return null;
        { const jt = this.getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray, geographicMapCellTypeArray, topLeftGeographicMapCellPosition, velocityProperties, layer); if (JThrowable.pending !== null) return null; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
        if (geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        }
        let topRightGeographicMapCellPosition: GeographicMapCellPosition | null = this.getPositionTopRight(geographicMapInterfaceArray, layer, x, y); if (JThrowable.pending !== null) return null;
        { const jt = this.getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray, geographicMapCellTypeArray, topRightGeographicMapCellPosition, velocityProperties, layer); if (JThrowable.pending !== null) return null; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
        if (geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        }
        let bottomLeftGeographicMapCellPosition: GeographicMapCellPosition | null = this.getPositionBottomLeft(geographicMapInterfaceArray, layer, x, y); if (JThrowable.pending !== null) return null;
        { const jt = this.getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray, geographicMapCellTypeArray, bottomLeftGeographicMapCellPosition, velocityProperties, layer); if (JThrowable.pending !== null) return null; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
        if (geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        }
        let bottomRightGeographicMapCellPosition: GeographicMapCellPosition | null = this.getPositionBottomRight(geographicMapInterfaceArray, layer, x, y); if (JThrowable.pending !== null) return null;
        { const jt = this.getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray, geographicMapCellTypeArray, bottomRightGeographicMapCellPosition, velocityProperties, layer); if (JThrowable.pending !== null) return null; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
        if (geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
        } else {
        }
        return geographicMapCellPosition;
    }
    

    getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            let possibleStepGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapCellPosition;
            let tiledLayer: AllBinaryTiledLayer | null = jnp(JArrays.get(geographicMapInterfaceArray, 0)).getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
            if (possibleStepGeographicMapCellPosition!.getColumn() > 0 && possibleStepGeographicMapCellPosition!.getRow() > 0 && possibleStepGeographicMapCellPosition!.getColumn() < tiledLayer!.getColumns() && possibleStepGeographicMapCellPosition!.getRow() < tiledLayer!.getRows()) { if (JThrowable.pending !== null) return null;
                this.geographicMapBehavior!.getCellTypeAt(geographicMapInterfaceArray, geographicMapCellTypeArray, possibleStepGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
                let hasSolidBlock: bool = this.hasSolidBlock(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return null;
                let hasOffMap: bool = this.isOffMap(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return null;
                if (hasSolidBlock || hasOffMap) {
                    this.previousGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                    return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                } else {
                    this.previousGeographicMapCellPosition = possibleStepGeographicMapCellPosition;
                    return possibleStepGeographicMapCellPosition;
                }
            } if (JThrowable.pending !== null) return null;
        } else {
        } if (JThrowable.pending !== null) return null;
        this.previousGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    moveAndLand(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            let topViewCharacterInterface: TopViewCharacterInterface | null = (changetype<TopViewCharacterInterface | null>(layer));
            topViewCharacterInterface!.terrainMove(geographicMapInterfaceArray, geographicMapCellTypeArray, x, y); if (JThrowable.pending !== null) return;
        } else {
        } if (JThrowable.pending !== null) return;
    }
    

    move(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): bool {
        if (JThrowable.pending !== null) return false;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getGeographicMapCellPositionIfNotSolidBlockOrOffMapLocation(geographicMapInterfaceArray, geographicMapCellTypeArray, velocityProperties, layer, x, y); if (JThrowable.pending !== null) return false;
        this.moveAndLand(geographicMapInterfaceArray, geographicMapCellTypeArray, geographicMapCellPosition, velocityProperties, layer, x, y); if (JThrowable.pending !== null) return false;
        if (geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    left(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getLeftPosition(geographicMapInterfaceArray, layer); if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            let possibleStepGeographicMapCellPosition: GeographicMapCellPosition | null = jnp(jnp(JArrays.get(geographicMapInterfaceArray, 0)).getGeographicMapCellPositionFactory()).getAt(geographicMapCellPosition!.getColumn(), geographicMapCellPosition!.getRow() - 1); if (JThrowable.pending !== null) return;
            this.geographicMapBehavior!.getCellTypeAt(geographicMapInterfaceArray, geographicMapCellTypeArray, possibleStepGeographicMapCellPosition); if (JThrowable.pending !== null) return;
            let hasSolidBlock: bool = this.hasSolidBlock(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return;
            if (hasSolidBlock) {
                if (this.autoStepBlocks) {
                    let topViewCharacterInterface: TopViewCharacterInterface | null = (changetype<TopViewCharacterInterface | null>(layer));
                    topViewCharacterInterface!.leftp(); if (JThrowable.pending !== null) return;
                } else {
                    jnp(velocityProperties!.getVelocityXBasicDecimalP()).setint(0); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else {
                let topViewCharacterInterface: TopViewCharacterInterface | null = (changetype<TopViewCharacterInterface | null>(layer));
                topViewCharacterInterface!.leftp(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    right(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getRightPosition(geographicMapInterfaceArray, layer); if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            let possibleStepGeographicMapCellPosition: GeographicMapCellPosition | null = jnp(jnp(JArrays.get(geographicMapInterfaceArray, 0)).getGeographicMapCellPositionFactory()).getAt(geographicMapCellPosition!.getColumn(), geographicMapCellPosition!.getRow() - 1); if (JThrowable.pending !== null) return;
            this.geographicMapBehavior!.getCellTypeAt(geographicMapInterfaceArray, geographicMapCellTypeArray, possibleStepGeographicMapCellPosition); if (JThrowable.pending !== null) return;
            let hasSolidBlock: bool = this.hasSolidBlock(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return;
            if (hasSolidBlock) {
                if (this.autoStepBlocks) {
                    let topViewCharacterInterface: TopViewCharacterInterface | null = (changetype<TopViewCharacterInterface | null>(layer));
                    topViewCharacterInterface!.rightp(); if (JThrowable.pending !== null) return;
                } else {
                    jnp(velocityProperties!.getVelocityXBasicDecimalP()).setint(0); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else {
                let topViewCharacterInterface: TopViewCharacterInterface | null = (changetype<TopViewCharacterInterface | null>(layer));
                topViewCharacterInterface!.rightp(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

