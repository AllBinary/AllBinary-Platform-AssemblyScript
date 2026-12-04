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
// package org.allbinary.game.layer
// import org.allbinary.util.BasicArrayList
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.layer.LayerInterface
// import org.allbinary.logic.math.BasicDecimal
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionTracking

@global export interface VehicleLayerInterface extends LayerInterface /* Java also extends VehiclePropertiesCompositeInterface */ {
    

    getGameKeyEventList(): BasicArrayList | null;
    

    getSpeedBasicDecimal(): BasicDecimal | null;
    

    isReadyForExplosion(): bool;
    

    getRotationAnimationInterface(): RotationAnimation | null;
    

    setRotationAnimationInterface(animationInterface: RotationAnimation | null): void;
    

    isDestroyed(): bool;
    

    isFinish(): bool;
    

    getFinalPosition(): i32;
    

    handleFinish(): void;
    

    getGeographicMapCellPositionTracking(): GeographicMapCellPositionTracking | null;
    

    getGeographicMapCellHistoryArray(): StaticArray<GeographicMapCellHistory | null> | null;
    

    setGeographicMapCellHistoryArray(geographicMapCellHistory: StaticArray<GeographicMapCellHistory | null> | null): void;

    getVehicleProperties(): VehicleProperties | null;
}

