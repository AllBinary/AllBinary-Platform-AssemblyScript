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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.game.identification.Group
// import org.allbinary.logic.math.BasicDecimal
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionTracking
// import org.allbinary.util.BasicArrayList

@global export class NullVehicleLayer extends JObject implements VehicleLayerInterface, VehiclePropertiesCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.NullVehicleLayer";
    }
    @lazy static jv_NULL_VEHICLE_LAYER: NullVehicleLayer | null = null;
    @lazy static js_NULL_VEHICLE_LAYER: bool = false;
    static get NULL_VEHICLE_LAYER(): NullVehicleLayer | null {
        if (!NullVehicleLayer.js_NULL_VEHICLE_LAYER) {
            NullVehicleLayer.js_NULL_VEHICLE_LAYER = true;
            NullVehicleLayer.jv_NULL_VEHICLE_LAYER = new NullVehicleLayer().jinit_NullVehicleLayer_0();
        }
        return NullVehicleLayer.jv_NULL_VEHICLE_LAYER;
    }
    static set NULL_VEHICLE_LAYER(value: NullVehicleLayer | null) {
        NullVehicleLayer.js_NULL_VEHICLE_LAYER = true;
        NullVehicleLayer.jv_NULL_VEHICLE_LAYER = value;
    }

    jinit_NullVehicleLayer_0(): NullVehicleLayer {
        super.jinit_JObject_0();
        return this;
    }
    

    getName(): string | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGroupInterface(): StaticArray<Group | null> | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setPosition(x: i32, y: i32, z: i32): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getHeight(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getWidth(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getHalfHeight(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getHalfWidth(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getXP(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getYP(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getZP(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getX2(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getY2(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getZ2(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    isVisible(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    moveDXYZ(dx: i32, dy: i32, dz: i32): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    setVisible(visible: bool): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    implmentsTickableInterface(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    implmentsCollidableInterface(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    implmentsGameInputInterface(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    implmentsArtificialIntelligenceCompositeInterface(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getType(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getVehicleProperties(): VehicleProperties | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGameKeyEventList(): BasicArrayList | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getSpeedBasicDecimal(): BasicDecimal | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isReadyForExplosion(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getRotationAnimationInterface(): RotationAnimation | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setRotationAnimationInterface(animationInterface: RotationAnimation | null): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    isDestroyed(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    isFinish(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getFinalPosition(): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    handleFinish(): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getGeographicMapCellPositionTracking(): GeographicMapCellPositionTracking | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGeographicMapCellHistoryArray(): StaticArray<GeographicMapCellHistory | null> | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setGeographicMapCellHistoryArray(geographicMapCellHistory: StaticArray<GeographicMapCellHistory | null> | null): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    paint(graphics: Graphics | null): void {
    }
    

    paintThreed(graphics: Graphics | null): void {
    }
}

