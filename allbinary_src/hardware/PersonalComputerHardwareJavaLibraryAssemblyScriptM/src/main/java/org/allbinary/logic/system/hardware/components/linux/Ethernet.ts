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
// package org.allbinary.logic.system.hardware.components.linux
// import org.allbinary.logic.system.hardware.components.interfaces.EthernetInterface
// import org.allbinary.logic.system.hardware.components.interfaces.HardwareComponentInterface

@global export class Ethernet extends JObject implements HardwareComponentInterface, EthernetInterface {

    jclassName(): string {
        return "org.allbinary.logic.system.hardware.components.linux.Ethernet";
    }
    data: string | null = null;

    jfields_Ethernet(): void {
    
    }
    

    jinit_Ethernet_1(data: string | null): Ethernet {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Ethernet();
        this.data = data;
        return this;
    }
    

    compareTo_1_HardwareComponentInterface(componentInterface: HardwareComponentInterface | null): bool {
        return true;
    }
    

    toString(): string | null {
        return this.data;
    }
}

