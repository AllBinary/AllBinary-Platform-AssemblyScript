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
// package org.allbinary.logic.system.hardware.windows
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.hardware.HardwareInterface
// import org.allbinary.logic.system.hardware.components.ComponentFactory
// import org.allbinary.logic.system.hardware.components.interfaces.BridgeInterface
// import org.allbinary.logic.system.hardware.components.interfaces.CpuInterface
// import org.allbinary.logic.system.hardware.components.interfaces.EthernetInterface
// import org.allbinary.logic.system.hardware.components.interfaces.FireWireInterface
// import org.allbinary.logic.system.hardware.components.interfaces.HardDriveControllerInterface
// import org.allbinary.logic.system.hardware.components.interfaces.HardDriveInterface
// import org.allbinary.logic.system.hardware.components.interfaces.HardwareComponentInterface
// import org.allbinary.logic.system.hardware.components.interfaces.MachineAccessControlAddressInterface
// import org.allbinary.logic.system.hardware.components.interfaces.MediaInterface
// import org.allbinary.logic.system.hardware.components.interfaces.MonitorInterface
// import org.allbinary.logic.system.hardware.components.interfaces.UsbInterface
// import org.allbinary.logic.system.hardware.components.interfaces.VideoInterface
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.ABHashtable

@global export class WindowsHardware extends JObject implements HardwareInterface {

    jclassName(): string {
        return "org.allbinary.logic.system.hardware.windows.WindowsHardware";
    }
    componentInterfaceVector: BasicArrayList | null = null;
    videoInterfaceVector: BasicArrayList | null = null;
    hardDriveControllerInterfaceVector: BasicArrayList | null = null;
    cpuInterfaceVector: BasicArrayList | null = null;
    usbInterfaceVector: BasicArrayList | null = null;
    ethernetInterfaceVector: BasicArrayList | null = null;
    multimediaInterfaceVector: BasicArrayList | null = null;
    fireWireInterfaceVector: BasicArrayList | null = null;
    bridgeInterfaceVector: BasicArrayList | null = null;
    hardDriveInterfaceVector: BasicArrayList | null = null;
    macInterfaceVector: BasicArrayList | null = null;
    monitorInterfaceVector: BasicArrayList | null = null;
    NAME: string | null = null;
    MINHARDWARE: i32 = 0;
    componentFactory: ComponentFactory | null = null;

    jfields_WindowsHardware(): void {
    this.componentInterfaceVector = null;
    this.videoInterfaceVector = null;
    this.hardDriveControllerInterfaceVector = null;
    this.cpuInterfaceVector = null;
    this.usbInterfaceVector = null;
    this.ethernetInterfaceVector = null;
    this.multimediaInterfaceVector = null;
    this.fireWireInterfaceVector = null;
    this.bridgeInterfaceVector = null;
    this.hardDriveInterfaceVector = null;
    this.macInterfaceVector = null;
    this.monitorInterfaceVector = null;
    this.NAME = "Windows Hardware Profile";
    this.MINHARDWARE = 0;
    this.componentFactory = ComponentFactory.getInstance();
    }
    

    jinit_WindowsHardware_0(): WindowsHardware {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_WindowsHardware();
        do {
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.componentInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.videoInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.hardDriveControllerInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.cpuInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.usbInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.ethernetInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.multimediaInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.fireWireInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.bridgeInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.hardDriveInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.macInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; this.monitorInterfaceVector = jt; }; if (JThrowable.pending !== null) break;
            if (jnn(this.componentInterfaceVector).size() < this.MINHARDWARE) { if (JThrowable.pending !== null) break;
                { JThrowable.raise(new JException().jinit_JException_1("Not Enough Data For A Valid License On Windows")); break; }
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getComponentType(component: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.ETHERNET)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.ETHERNET);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.BRIDGE)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.BRIDGE);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.IDE)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.IDE);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.MULTIMEDIA)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.MULTIMEDIA);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.SCSI)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.SCSI);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.USB)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.USB);
        } else { if (JThrowable.pending !== null) return null; if (JString.indexOf1(component, JObject.jtoString(this.componentFactory!.VGA)) >= 0) { if (JThrowable.pending !== null) return null;
            return JObject.jtoString(this.componentFactory!.VGA);
        } else { if (JThrowable.pending !== null) return null;
            return null;
        } } } } } } } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getMultimedia(index: i32): MediaInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<MediaInterface | null>(this.multimediaInterfaceVector!.get(index));
    }
    

    getBridge(index: i32): BridgeInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<BridgeInterface | null>(this.bridgeInterfaceVector!.get(index));
    }
    

    getCpu(index: i32): CpuInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<CpuInterface | null>(this.cpuInterfaceVector!.get(index));
    }
    

    getEthernet(index: i32): EthernetInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<EthernetInterface | null>(this.ethernetInterfaceVector!.get(index));
    }
    

    getFireWire(index: i32): FireWireInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<FireWireInterface | null>(this.fireWireInterfaceVector!.get(index));
    }
    

    getHardDriveController(index: i32): HardDriveControllerInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<HardDriveControllerInterface | null>(this.hardDriveControllerInterfaceVector!.get(index));
    }
    

    getHardDrive(index: i32): HardDriveInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<HardDriveInterface | null>(this.hardDriveInterfaceVector!.get(index));
    }
    

    getMachineAccessControlAddress(index: i32): MachineAccessControlAddressInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<MachineAccessControlAddressInterface | null>(this.macInterfaceVector!.get(index));
    }
    

    getMonitor(index: i32): MonitorInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<MonitorInterface | null>(this.monitorInterfaceVector!.get(index));
    }
    

    getUsb(index: i32): UsbInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<UsbInterface | null>(this.usbInterfaceVector!.get(index));
    }
    

    getVideo(index: i32): VideoInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<VideoInterface | null>(this.videoInterfaceVector!.get(index));
    }
    

    getComponent(index: i32): HardwareComponentInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<HardwareComponentInterface | null>(this.componentInterfaceVector!.get(index));
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let hardwareBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = this.componentInterfaceVector!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let componentInterface: HardwareComponentInterface | null = changetype<HardwareComponentInterface | null>(this.componentInterfaceVector!.get(index)); if (JThrowable.pending !== null) return null;
            hardwareBuffer!.append(JObject.jtoString(componentInterface)); if (JThrowable.pending !== null) return null;
            hardwareBuffer!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).NEW_LINE); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(hardwareBuffer);
    }
    

    compareTo(hardwareInterface: HardwareInterface | null): bool {
        return true;
    }
    

    difference(hardwareInterface: HardwareInterface | null): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StdUtil | null>(StdUtil.getInstance()).NULL_TABLE;
    }
}

