const QUESTIONS = [
  // ── ROUTING ──────────────────────────────────────────────────────────────
  {
    id:1, topic:"Routing", subtopic:"Static Routes",
    q:"Which command creates a static route to 192.168.10.0/24 via next-hop 10.0.0.1?",
    options:["ip route 192.168.10.0 255.255.255.0 10.0.0.1","ip route 10.0.0.1 192.168.10.0 255.255.255.0","route add 192.168.10.0/24 via 10.0.0.1","ip static-route 192.168.10.0 255.255.255.0 10.0.0.1"],
    answer:0, explanation:"The syntax is: ip route [network] [mask] [next-hop or exit-interface]. Option A is correct."
  },
  {
    id:2, topic:"Routing", subtopic:"Static Routes",
    q:"What is a floating static route?",
    options:["A route that changes dynamically","A static route with a higher administrative distance used as a backup","A route learned via DHCP","A route with no next-hop specified"],
    answer:1, explanation:"A floating static route has a higher AD than the primary route. It only becomes active if the primary route is removed from the routing table."
  },
  {
    id:3, topic:"Routing", subtopic:"OSPFv2",
    q:"What is the default Hello interval for OSPF on a broadcast network?",
    options:["5 seconds","10 seconds","30 seconds","40 seconds"],
    answer:1, explanation:"OSPF default Hello interval is 10 seconds on broadcast/point-to-point. Dead interval defaults to 40 seconds (4x Hello)."
  },
  {
    id:4, topic:"Routing", subtopic:"OSPFv2",
    q:"Which OSPF network type elects a DR and BDR?",
    options:["Point-to-point","Loopback","Broadcast","Point-to-multipoint"],
    answer:2, explanation:"DR/BDR election occurs on broadcast network types (e.g., Ethernet). Point-to-point networks do not elect a DR/BDR."
  },
  {
    id:5, topic:"Routing", subtopic:"OSPFv2",
    q:"An OSPF router with RID 1.1.1.1 and a neighbor with RID 2.2.2.2 are on the same broadcast segment. Which becomes the DR?",
    options:["1.1.1.1 because it is lower","2.2.2.2 because it is higher","The one with the higher interface priority","It depends on which came up first"],
    answer:2, explanation:"DR election is based on highest OSPF priority first (default 1). If tied, the highest RID wins. RID alone determines winner only when priorities are equal."
  },
  {
    id:6, topic:"Routing", subtopic:"OSPFv2",
    q:"Which command verifies OSPF neighbor adjacencies?",
    options:["show ip route ospf","show ip ospf neighbor","show ip ospf interface","show ip ospf database"],
    answer:1, explanation:"'show ip ospf neighbor' displays the neighbor table including state (Full, 2WAY, etc.), DR/BDR roles, and interface."
  },
  {
    id:7, topic:"Routing", subtopic:"OSPFv2",
    q:"What OSPF state indicates a full neighbor adjacency?",
    options:["2WAY","EXSTART","EXCHANGE","FULL"],
    answer:3, explanation:"FULL state means LSDB synchronization is complete. 2WAY means the routers see each other but are not exchanging LSAs (non-DR/BDR on broadcast)."
  },
  {
    id:8, topic:"Routing", subtopic:"OSPFv2",
    q:"What multicast address does OSPF use to send Hello packets on a broadcast network?",
    options:["224.0.0.5","224.0.0.6","224.0.0.9","224.0.0.10"],
    answer:0, explanation:"224.0.0.5 is AllSPFRouters — used for Hellos and LSUs to all OSPF routers. 224.0.0.6 is AllDRouters — used to send packets only to DR/BDR."
  },
  {
    id:9, topic:"Routing", subtopic:"OSPFv2",
    q:"What does the OSPF cost metric represent?",
    options:["Hop count","Bandwidth","Delay","Reference bandwidth divided by interface bandwidth"],
    answer:3, explanation:"OSPF cost = reference bandwidth / interface bandwidth. Default reference is 100 Mbps. A 100 Mbps link has cost 1; a 10 Mbps link has cost 10."
  },
  {
    id:10, topic:"Routing", subtopic:"OSPFv2",
    q:"How do you change the OSPF reference bandwidth to 1 Gbps?",
    options:["bandwidth 1000000 (interface)","auto-cost reference-bandwidth 1000 (router ospf)","ip ospf cost 1 (interface)","ospf reference 1000000"],
    answer:1, explanation:"Use 'auto-cost reference-bandwidth 1000' under 'router ospf'. The value is in Mbps, so 1000 = 1 Gbps."
  },
  {
    id:11, topic:"Routing", subtopic:"Administrative Distance",
    q:"What is the default administrative distance of OSPF?",
    options:["90","100","110","120"],
    answer:2, explanation:"OSPF AD = 110. EIGRP internal = 90, RIP = 120, IS-IS = 115. Lower AD is preferred."
  },
  {
    id:12, topic:"Routing", subtopic:"Administrative Distance",
    q:"A router has both an OSPF route and a static route to 10.0.0.0/8. Which is preferred by default?",
    options:["OSPF (AD 110)","Static (AD 1)","The one with longer prefix match","They load-balance"],
    answer:1, explanation:"Static routes have AD of 1 (connected = 0). Since 1 < 110, the static route is preferred. Lower AD wins."
  },
  {
    id:13, topic:"Routing", subtopic:"Administrative Distance",
    q:"What is the AD of a directly connected route?",
    options:["0","1","5","10"],
    answer:0, explanation:"Directly connected routes have AD 0 — the most trusted source. Static = 1, eBGP = 20, EIGRP internal = 90, OSPF = 110."
  },
  {
    id:14, topic:"Routing", subtopic:"Route Selection",
    q:"Two routes exist: 192.168.1.0/24 via OSPF and 192.168.1.128/25 via RIP. A packet to 192.168.1.200 takes which route?",
    options:["OSPF /24 because lower AD","RIP /25 because longer prefix match","OSPF /24 because better metric","Load balanced between both"],
    answer:1, explanation:"Longest prefix match ALWAYS wins before AD or metric is considered. /25 is more specific than /24, so the RIP route wins."
  },
  {
    id:15, topic:"Routing", subtopic:"IPv6 Routing",
    q:"Which command enables IPv6 routing on a Cisco router?",
    options:["ip routing ipv6","ipv6 unicast-routing","ipv6 routing enable","ip ipv6 routing"],
    answer:1, explanation:"'ipv6 unicast-routing' is required to enable IPv6 routing. Without it, the router will not forward IPv6 packets between interfaces."
  },

  // ── VLANs ─────────────────────────────────────────────────────────────────
  {
    id:16, topic:"Switching", subtopic:"VLANs",
    q:"What is the default VLAN on a Cisco switch?",
    options:["VLAN 0","VLAN 1","VLAN 100","VLAN 1002"],
    answer:1, explanation:"VLAN 1 is the default and native VLAN. All ports belong to VLAN 1 by default. VLANs 1002-1005 are reserved for legacy protocols."
  },
  {
    id:17, topic:"Switching", subtopic:"VLANs",
    q:"Which command assigns port Gi0/1 to VLAN 10 as an access port?",
    options:["switchport mode access\nswitchport access vlan 10","switchport vlan 10","vlan 10 port Gi0/1","switchport access 10"],
    answer:0, explanation:"First set the port to access mode, then assign the VLAN. Both commands are required in sequence."
  },
  {
    id:18, topic:"Switching", subtopic:"VLANs",
    q:"A trunk port uses 802.1Q. What happens to frames in the native VLAN?",
    options:["They are dropped","They are sent with a VLAN tag","They are sent untagged","They require encapsulation ISL"],
    answer:2, explanation:"802.1Q native VLAN frames are sent untagged on the trunk. The receiving switch assigns them to its native VLAN. Native VLAN mismatch causes connectivity issues."
  },
  {
    id:19, topic:"Switching", subtopic:"VLANs",
    q:"What protocol is used to prune VLANs from trunk links automatically?",
    options:["STP","VTP","CDP","DTP"],
    answer:1, explanation:"VTP (VLAN Trunking Protocol) can prune VLANs from trunks to reduce unnecessary broadcast traffic. VTP pruning must be enabled."
  },
  {
    id:20, topic:"Switching", subtopic:"Inter-VLAN Routing",
    q:"What is a 'router-on-a-stick'?",
    options:["A router connected to a switch using multiple physical links","A router using one physical interface with subinterfaces for inter-VLAN routing","A Layer 3 switch performing inter-VLAN routing","A router acting as a DHCP server for VLANs"],
    answer:1, explanation:"Router-on-a-stick uses one physical link with 802.1Q subinterfaces (e.g., Gi0/0.10, Gi0/0.20) to route between VLANs. The connected switchport must be in trunk mode."
  },
  {
    id:21, topic:"Switching", subtopic:"Inter-VLAN Routing",
    q:"Which command creates a subinterface for VLAN 20 on Gi0/0?",
    options:["interface Gi0/0.20\nencapsulation dot1q 20","interface Gi0/0 vlan 20","subinterface Gi0/0 20","interface vlan 20"],
    answer:0, explanation:"Create the subinterface with 'interface Gi0/0.20', then apply 'encapsulation dot1q 20' to tag traffic for VLAN 20. Then assign an IP address."
  },

  // ── STP ───────────────────────────────────────────────────────────────────
  {
    id:22, topic:"Switching", subtopic:"STP",
    q:"What is the default STP bridge priority?",
    options:["0","4096","32768","65535"],
    answer:2, explanation:"Default bridge priority is 32768 (+ VLAN ID for PVST+). Lower priority wins the root bridge election. Priority must be a multiple of 4096."
  },
  {
    id:23, topic:"Switching", subtopic:"STP",
    q:"Which STP port state forwards traffic AND populates the MAC table?",
    options:["Blocking","Listening","Learning","Forwarding"],
    answer:3, explanation:"Only Forwarding state sends/receives user traffic. Learning populates the MAC table but doesn't forward. Blocking only receives BPDUs."
  },
  {
    id:24, topic:"Switching", subtopic:"STP",
    q:"What is the purpose of PortFast?",
    options:["Elects the root bridge faster","Allows an access port to skip Listening/Learning and go straight to Forwarding","Enables BPDU filtering on trunk ports","Speeds up root port election"],
    answer:1, explanation:"PortFast skips Listening and Learning states (30 seconds total) for access ports connected to end devices. Never enable on ports connected to other switches."
  },
  {
    id:25, topic:"Switching", subtopic:"STP",
    q:"BPDU Guard does what when a PortFast-enabled port receives a BPDU?",
    options:["Logs a warning message","Places the port in err-disabled state","Disables STP on the port","Elects a new root bridge"],
    answer:1, explanation:"BPDU Guard err-disables the port immediately when a BPDU is received. This prevents rogue switches from being connected to access ports."
  },
  {
    id:26, topic:"Switching", subtopic:"RSTP",
    q:"Which RSTP port role replaces the STP Blocking port?",
    options:["Alternate","Backup","Discarding","Edge"],
    answer:0, explanation:"RSTP replaces Blocking with Alternate (backup to root port) and Backup (backup to designated port). RSTP converges much faster — sub-second vs 30-50 seconds."
  },

  // ── ACLs ──────────────────────────────────────────────────────────────────
  {
    id:27, topic:"Security", subtopic:"ACLs",
    q:"Where should a standard ACL be applied?",
    options:["As close to the source as possible","As close to the destination as possible","On the router's loopback interface","Only on WAN interfaces"],
    answer:1, explanation:"Standard ACLs filter only by source IP. Apply close to destination to avoid blocking traffic to other destinations. Extended ACLs should be placed close to the source."
  },
  {
    id:28, topic:"Security", subtopic:"ACLs",
    q:"What does a standard ACL use as its matching criteria?",
    options:["Source and destination IP","Source IP only","Destination IP only","Source IP and port number"],
    answer:1, explanation:"Standard ACLs (1-99, 1300-1999) match only on source IP address. Extended ACLs match source/destination IP, protocol, and port."
  },
  {
    id:29, topic:"Security", subtopic:"ACLs",
    q:"Which wildcard mask matches exactly one host at 192.168.1.10?",
    options:["255.255.255.255","0.0.0.255","0.0.0.0","255.255.255.0"],
    answer:2, explanation:"Wildcard mask 0.0.0.0 means all bits must match — it matches exactly one address. 'host 192.168.1.10' is shorthand for '192.168.1.10 0.0.0.0'."
  },
  {
    id:30, topic:"Security", subtopic:"ACLs",
    q:"An extended ACL permits TCP from any source to 10.1.1.1 port 80. What is the correct syntax?",
    options:["permit tcp any host 10.1.1.1 eq 80","permit tcp any 10.1.1.1 80","access-list permit 10.1.1.1 port 80","permit 80 any 10.1.1.1"],
    answer:0, explanation:"Extended ACL syntax: permit/deny [protocol] [src] [dst] [eq port]. 'host' keyword = /32 wildcard. 'any' = 0.0.0.0 255.255.255.255."
  },
  {
    id:31, topic:"Security", subtopic:"ACLs",
    q:"What is the implicit rule at the end of every ACL?",
    options:["permit any","deny any","permit established","log any"],
    answer:1, explanation:"Every ACL ends with an implicit 'deny any'. If no rule matches, traffic is dropped. This is why you need at least one permit statement or all traffic is blocked."
  },

  // ── NAT ───────────────────────────────────────────────────────────────────
  {
    id:32, topic:"IP Services", subtopic:"NAT",
    q:"What is PAT (Port Address Translation)?",
    options:["Translating one public IP to many private IPs","Translating many private IPs to one public IP using port numbers","Translating port numbers between networks","Static mapping of one private to one public IP"],
    answer:1, explanation:"PAT (also called NAT overload) maps many private IPs to a single public IP by tracking connections using unique port numbers. Most home routers use PAT."
  },
  {
    id:33, topic:"IP Services", subtopic:"NAT",
    q:"Which interface is typically marked as 'ip nat inside'?",
    options:["The interface connected to the Internet","The interface connected to the internal LAN","Both interfaces","The loopback interface"],
    answer:1, explanation:"'ip nat inside' goes on internal LAN interfaces. 'ip nat outside' goes on the WAN/Internet-facing interface. Both are required for NAT to function."
  },
  {
    id:34, topic:"IP Services", subtopic:"NAT",
    q:"Which command enables PAT using the outside interface IP?",
    options:["ip nat inside source list 1 interface Gi0/0 overload","ip nat pool MYPOOL","ip nat translate","ip nat outside source list 1 overload"],
    answer:0, explanation:"'ip nat inside source list [ACL] interface [outside-int] overload' enables PAT using the outside interface's IP. 'overload' enables port multiplexing."
  },

  // ── DHCP ──────────────────────────────────────────────────────────────────
  {
    id:35, topic:"IP Services", subtopic:"DHCP",
    q:"What are the four steps of DHCP address assignment in order?",
    options:["Discover, Offer, Request, Acknowledge","Offer, Discover, Acknowledge, Request","Request, Offer, Discover, Acknowledge","Discover, Request, Offer, Acknowledge"],
    answer:0, explanation:"DORA: Discover (client broadcast), Offer (server unicast/broadcast), Request (client broadcast), Acknowledge (server). Remember DORA."
  },
  {
    id:36, topic:"IP Services", subtopic:"DHCP",
    q:"Which command configures a DHCP relay agent?",
    options:["ip helper-address [server-IP]","ip dhcp relay [server-IP]","ip forward-protocol udp 67","service dhcp relay"],
    answer:0, explanation:"'ip helper-address' on the router interface facing the client forwards DHCP broadcasts (UDP 67/68) to the DHCP server as unicast. Applied on the client-side interface."
  },

  // ── DNS & NTP ─────────────────────────────────────────────────────────────
  {
    id:37, topic:"IP Services", subtopic:"DNS",
    q:"Which port does DNS use?",
    options:["TCP 53 only","UDP 53 only","UDP 53 (queries) and TCP 53 (zone transfers)","TCP 443"],
    answer:2, explanation:"DNS uses UDP 53 for queries (fast, small). TCP 53 is used for zone transfers (AXFR) and when responses exceed 512 bytes. Both ports must be open."
  },
  {
    id:38, topic:"IP Services", subtopic:"NTP",
    q:"What is the purpose of NTP?",
    options:["Network topology discovery","Synchronizing clocks across network devices","Providing IP addresses dynamically","Encrypting management traffic"],
    answer:1, explanation:"NTP (Network Time Protocol, UDP 123) synchronizes clocks. Accurate time is critical for log correlation, certificates, and Kerberos authentication."
  },

  // ── WIRELESS ──────────────────────────────────────────────────────────────
  {
    id:39, topic:"Wireless", subtopic:"Standards",
    q:"Which Wi-Fi standard operates on both 2.4 GHz and 5 GHz bands?",
    options:["802.11a","802.11b","802.11n","802.11ac"],
    answer:2, explanation:"802.11n (Wi-Fi 4) supports both 2.4 GHz and 5 GHz. 802.11a = 5 GHz only. 802.11b/g = 2.4 GHz only. 802.11ac = 5 GHz only."
  },
  {
    id:40, topic:"Wireless", subtopic:"Standards",
    q:"What is the maximum theoretical throughput of 802.11ac Wave 2?",
    options:["150 Mbps","600 Mbps","1.3 Gbps","6.9 Gbps"],
    answer:3, explanation:"802.11ac Wave 2 supports up to 6.9 Gbps using 8x8 MU-MIMO and 160 MHz channels. Practical throughput is much lower. 802.11ax (Wi-Fi 6) improves on this."
  },
  {
    id:41, topic:"Wireless", subtopic:"Security",
    q:"Which wireless security protocol should be used in a modern enterprise?",
    options:["WEP","WPA","WPA2-Personal","WPA2-Enterprise with 802.1X"],
    answer:3, explanation:"WPA2-Enterprise with 802.1X provides individual authentication using RADIUS. WEP is broken. WPA2-Personal uses a shared PSK — fine for home, not enterprise."
  },
  {
    id:42, topic:"Wireless", subtopic:"Architecture",
    q:"What is a WLC used for?",
    options:["Providing DHCP to wireless clients","Centrally managing lightweight access points","Routing between WLANs","Encrypting wireless traffic at the edge"],
    answer:1, explanation:"A Wireless LAN Controller (WLC) centrally manages lightweight APs. It handles client roaming, configuration, firmware updates, and RF management via CAPWAP tunnels."
  },

  // ── NETWORK FUNDAMENTALS ─────────────────────────────────────────────────
  {
    id:43, topic:"Fundamentals", subtopic:"OSI Model",
    q:"At which OSI layer do routers primarily operate?",
    options:["Layer 1","Layer 2","Layer 3","Layer 4"],
    answer:2, explanation:"Routers operate at Layer 3 (Network). They make forwarding decisions based on IP addresses. Switches = Layer 2, Hubs = Layer 1, Firewalls often = Layer 4-7."
  },
  {
    id:44, topic:"Fundamentals", subtopic:"OSI Model",
    q:"What PDU is used at the Data Link layer?",
    options:["Bit","Frame","Packet","Segment"],
    answer:1, explanation:"Layer 2 = Frame. Layer 3 = Packet. Layer 4 = Segment (TCP) or Datagram (UDP). Layer 1 = Bit."
  },
  {
    id:45, topic:"Fundamentals", subtopic:"TCP vs UDP",
    q:"Which protocol provides reliable, ordered delivery?",
    options:["UDP","TCP","ICMP","ARP"],
    answer:1, explanation:"TCP provides reliability via sequence numbers, acknowledgments, and retransmission. UDP is connectionless and unreliable but faster — used for DNS, DHCP, video streaming."
  },
  {
    id:46, topic:"Fundamentals", subtopic:"TCP vs UDP",
    q:"Which of these applications uses UDP?",
    options:["HTTP","FTP","TFTP","SSH"],
    answer:2, explanation:"TFTP uses UDP 69. HTTP = TCP 80, FTP = TCP 20/21, SSH = TCP 22. UDP is used where speed matters more than reliability (TFTP, DNS, DHCP, streaming)."
  },
  {
    id:47, topic:"Fundamentals", subtopic:"ARP",
    q:"What does ARP resolve?",
    options:["Domain name to IP address","IP address to MAC address","MAC address to IP address","IP address to port number"],
    answer:1, explanation:"ARP (Address Resolution Protocol) resolves IPv4 addresses to MAC addresses within the same subnet. A host broadcasts 'Who has IP x.x.x.x? Tell me your MAC.'"
  },
  {
    id:48, topic:"Fundamentals", subtopic:"IPv4 Addressing",
    q:"What is the broadcast address for 192.168.10.0/26?",
    options:["192.168.10.63","192.168.10.127","192.168.10.255","192.168.10.31"],
    answer:0, explanation:"/26 = 255.255.255.192. Block size = 64. First block: .0-.63. Broadcast = .63 (last address). Next block starts at .64."
  },
  {
    id:49, topic:"Fundamentals", subtopic:"IPv4 Addressing",
    q:"How many usable hosts are in a /28 subnet?",
    options:["14","16","30","32"],
    answer:0, explanation:"/28 = 16 addresses total (2^4). Subtract 2 (network + broadcast) = 14 usable hosts."
  },
  {
    id:50, topic:"Fundamentals", subtopic:"IPv6",
    q:"What type of IPv6 address is FE80::1?",
    options:["Global unicast","Unique local","Link-local","Multicast"],
    answer:2, explanation:"FE80::/10 is the link-local range. Link-local addresses are automatically assigned and only valid on the local link. They're used for neighbor discovery and routing protocol hellos."
  },

  // ── MORE ROUTING ──────────────────────────────────────────────────────────
  {
    id:51, topic:"Routing", subtopic:"OSPFv2",
    q:"Which LSA type is generated by an ABR to summarize routes between areas?",
    options:["Type 1 (Router LSA)","Type 2 (Network LSA)","Type 3 (Summary LSA)","Type 5 (AS External LSA)"],
    answer:2, explanation:"Type 3 Summary LSAs are generated by ABRs (Area Border Routers) to advertise routes between OSPF areas. Type 1 = intra-area routers, Type 5 = external routes."
  },
  {
    id:52, topic:"Routing", subtopic:"OSPFv2",
    q:"What command configures OSPF area 0 on an interface with network 10.0.0.0/8?",
    options:["network 10.0.0.0 0.255.255.255 area 0","network 10.0.0.0 255.0.0.0 area 0","ospf area 0 10.0.0.0/8","ip ospf 1 area 0"],
    answer:0, explanation:"Under 'router ospf [pid]', use: network [address] [wildcard-mask] area [area-id]. Wildcard = inverse of subnet mask. /8 = 255.0.0.0 so wildcard = 0.255.255.255."
  },
  {
    id:53, topic:"Routing", subtopic:"OSPFv2",
    q:"Two OSPF routers won't form an adjacency. Both are on the same subnet. What should you check first?",
    options:["Router IDs match","Area numbers match","Process IDs match","MTU sizes match"],
    answer:1, explanation:"OSPF neighbors must be in the same area. Area mismatch is the most common cause. Also check: Hello/Dead timers, subnet mask, authentication, MTU. Process IDs don't need to match."
  },
  {
    id:54, topic:"Routing", subtopic:"OSPFv2",
    q:"What is OSPF area 0 called?",
    options:["Stub area","NSSA","Transit area","Backbone area"],
    answer:3, explanation:"Area 0 is the backbone area. All other OSPF areas must connect to area 0, directly or via a virtual link. Inter-area traffic must transit the backbone."
  },
  {
    id:55, topic:"Routing", subtopic:"Default Route",
    q:"Which command injects a default route into OSPF?",
    options:["ip route 0.0.0.0 0.0.0.0 [next-hop]","default-information originate","redistribute default","ip default-network"],
    answer:1, explanation:"'default-information originate' under 'router ospf' redistributes the default route into OSPF. Without 'always', the router must already have a default route in its table."
  },
  {
    id:56, topic:"Routing", subtopic:"EIGRP",
    q:"What is EIGRP's metric based on by default?",
    options:["Hop count","Bandwidth and delay","Bandwidth only","Bandwidth, delay, load, and reliability"],
    answer:1, explanation:"EIGRP uses bandwidth and delay by default (K1=1, K3=1, K2=K4=K5=0). While load and reliability are available, they cause route flapping and are not used by default."
  },

  // ── SECURITY ─────────────────────────────────────────────────────────────
  {
    id:57, topic:"Security", subtopic:"Port Security",
    q:"What does port security violation mode 'restrict' do?",
    options:["Shuts the port down","Drops violating frames and increments counter, port stays up","Drops violating frames silently, no log","Allows the new MAC and removes the oldest"],
    answer:1, explanation:"Restrict: drops frames, increments violation counter, sends syslog. Protect: drops frames silently. Shutdown: err-disables port (default mode)."
  },
  {
    id:58, topic:"Security", subtopic:"SSH",
    q:"What is required before configuring SSH on a Cisco router?",
    options:["Enable password","A hostname other than 'Router' and a domain name","TACACS+ server","AAA configuration"],
    answer:1, explanation:"SSH requires a hostname (not default) and a domain name to generate RSA keys via 'crypto key generate rsa'. Without keys, SSH cannot function."
  },
  {
    id:59, topic:"Security", subtopic:"AAA",
    q:"What does AAA stand for?",
    options:["Authentication, Authorization, Accounting","Authentication, Access, Auditing","Authorization, Access, Accounting","Adaptive Access Architecture"],
    answer:0, explanation:"AAA = Authentication (who are you?), Authorization (what can you do?), Accounting (what did you do?). Implemented via RADIUS or TACACS+ servers."
  },
  {
    id:60, topic:"Security", subtopic:"DHCP Snooping",
    q:"What does DHCP snooping protect against?",
    options:["ARP poisoning","Rogue DHCP servers","MAC flooding","STP root bridge attacks"],
    answer:1, explanation:"DHCP snooping blocks DHCP offers from untrusted ports, preventing rogue DHCP servers. Only ports connected to legitimate servers are marked 'trusted'."
  },

  // ── WAN ───────────────────────────────────────────────────────────────────
  {
    id:61, topic:"WAN", subtopic:"Technologies",
    q:"What is the difference between a leased line and a broadband WAN connection?",
    options:["Leased lines are wireless","Leased lines are dedicated point-to-point; broadband is shared","Broadband is always faster","Leased lines use MPLS"],
    answer:1, explanation:"Leased lines (T1, E1) provide dedicated, guaranteed bandwidth. Broadband (cable, DSL, fiber) is shared infrastructure with variable performance but lower cost."
  },
  {
    id:62, topic:"WAN", subtopic:"VPN",
    q:"Which protocol is commonly used for site-to-site VPN tunnels on Cisco routers?",
    options:["GRE only","IPsec","SSL/TLS","L2TP without IPsec"],
    answer:1, explanation:"IPsec provides encryption, authentication, and integrity for site-to-site VPNs. GRE alone provides no encryption. GRE+IPsec combines tunneling with security."
  },
  {
    id:63, topic:"WAN", subtopic:"MPLS",
    q:"What is the role of a PE router in MPLS?",
    options:["Provider Edge — connects customer sites to the MPLS backbone","Provider — core MPLS switching","Customer Edge — on the customer premises","Label Switch Router in the core"],
    answer:0, explanation:"PE (Provider Edge) routers sit at the edge of the MPLS network, interfacing with customer CE routers. P (Provider) routers are in the core. CE is at the customer site."
  },

  // ── NETWORK MANAGEMENT ───────────────────────────────────────────────────
  {
    id:64, topic:"Management", subtopic:"SNMP",
    q:"What does SNMP use to send unsolicited alerts to a manager?",
    options:["GET requests","SET requests","Traps","Polls"],
    answer:2, explanation:"SNMP Traps are unsolicited notifications sent by agents to the manager when an event occurs. SNMPv1/v2c traps are unreliable (UDP). SNMPv3 adds encryption and authentication."
  },
  {
    id:65, topic:"Management", subtopic:"Syslog",
    q:"Which syslog severity level is most critical?",
    options:["Level 0 (Emergency)","Level 3 (Error)","Level 5 (Notice)","Level 7 (Debug)"],
    answer:0, explanation:"Syslog levels 0-7: 0=Emergency, 1=Alert, 2=Critical, 3=Error, 4=Warning, 5=Notice, 6=Informational, 7=Debug. Lower number = higher severity. Remember: Every Awesome Cisco Engineer Will Need Ice Daily."
  },
  {
    id:66, topic:"Management", subtopic:"CDP/LLDP",
    q:"What is the purpose of CDP?",
    options:["Discover neighboring Cisco devices","Provide dynamic IP addressing","Monitor interface errors","Encrypt management traffic"],
    answer:0, explanation:"CDP (Cisco Discovery Protocol) is a Layer 2 protocol that discovers directly connected Cisco devices. 'show cdp neighbors' displays device type, port, and platform. LLDP is the vendor-neutral alternative."
  },

  // ── SDN / AUTOMATION ─────────────────────────────────────────────────────
  {
    id:67, topic:"Automation", subtopic:"SDN",
    q:"What is the function of the SDN control plane?",
    options:["Forwarding packets based on MAC addresses","Making routing and forwarding decisions centrally","Encrypting data in transit","Managing physical cables"],
    answer:1, explanation:"In SDN, the control plane is centralized in a controller that makes forwarding decisions. The data plane (switches/routers) just forwards packets per the controller's instructions."
  },
  {
    id:68, topic:"Automation", subtopic:"REST APIs",
    q:"Which HTTP method is used to retrieve data from a REST API?",
    options:["POST","GET","PUT","DELETE"],
    answer:1, explanation:"REST API methods: GET (retrieve), POST (create), PUT (update/replace), PATCH (partial update), DELETE (remove). GET is read-only and idempotent."
  },
  {
    id:69, topic:"Automation", subtopic:"Configuration Management",
    q:"Which of these is a network configuration management tool?",
    options:["Wireshark","Ansible","Nmap","SolarWinds"],
    answer:1, explanation:"Ansible automates network device configuration using YAML playbooks. Chef, Puppet, and Salt are alternatives. Wireshark = packet capture, Nmap = port scanning."
  },
  {
    id:70, topic:"Automation", subtopic:"DNA Center",
    q:"What is Cisco DNA Center used for?",
    options:["Wireless encryption","Centralized network management and intent-based networking","Physical cable management","DHCP services"],
    answer:1, explanation:"Cisco DNA Center provides centralized management, automation, and analytics for Cisco networks. It supports intent-based networking, policy enforcement, and integrates with REST APIs."
  },

  // ── MORE ROUTING & TROUBLESHOOTING ───────────────────────────────────────
  {
    id:71, topic:"Routing", subtopic:"Troubleshooting",
    q:"You can ping a remote host but cannot reach a web server at the same IP. What is the most likely cause?",
    options:["Routing is broken","ACL blocking TCP port 80","MTU mismatch","DNS failure"],
    answer:1, explanation:"Ping (ICMP) works but TCP doesn't = likely a firewall/ACL blocking the specific port. If routing was broken, ping would also fail. MTU issues cause specific packet size failures."
  },
  {
    id:72, topic:"Routing", subtopic:"Troubleshooting",
    q:"Which command shows the next-hop for a specific destination on a Cisco router?",
    options:["show ip route [destination]","show ip interface brief","show ip ospf neighbor","traceroute [destination]"],
    answer:0, explanation:"'show ip route [IP]' shows the routing table entry for that specific destination including next-hop and outgoing interface. Use 'show ip route' for the full table."
  },
  {
    id:73, topic:"Routing", subtopic:"HSRP",
    q:"What is the purpose of HSRP?",
    options:["Load balancing between routers","Providing a virtual default gateway for redundancy","Encrypting routing updates","Speeding up OSPF convergence"],
    answer:1, explanation:"HSRP (Hot Standby Router Protocol) creates a virtual IP/MAC address shared by multiple routers. If the active router fails, the standby takes over transparently. Hosts always use the virtual IP as their gateway."
  },
  {
    id:74, topic:"Routing", subtopic:"HSRP",
    q:"In HSRP, what is the default hello timer?",
    options:["1 second","3 seconds","10 seconds","30 seconds"],
    answer:1, explanation:"HSRP default: Hello = 3 seconds, Hold = 10 seconds. The standby router becomes active if it doesn't receive a Hello within the hold time."
  },
  {
    id:75, topic:"Switching", subtopic:"EtherChannel",
    q:"What is EtherChannel?",
    options:["A protocol for wireless channel bonding","Bundling multiple physical links into one logical link","A trunk negotiation protocol","STP enhancement for faster convergence"],
    answer:1, explanation:"EtherChannel (LACP/PAgP) bundles up to 8 physical links into one logical link, providing increased bandwidth and redundancy. STP sees it as a single link, preventing blocking of member ports."
  },
  {
    id:76, topic:"Switching", subtopic:"EtherChannel",
    q:"Which protocol is the industry-standard for EtherChannel negotiation?",
    options:["PAgP","LACP","CDP","DTP"],
    answer:1, explanation:"LACP (802.3ad) is vendor-neutral. PAgP is Cisco-proprietary. Both negotiate EtherChannel. LACP modes: active/passive. PAgP modes: desirable/auto."
  },
  {
    id:77, topic:"Fundamentals", subtopic:"Cabling",
    q:"When would you use a crossover cable between two devices?",
    options:["Router to switch","PC to switch","Switch to switch (without Auto-MDIX)","PC to hub"],
    answer:2, explanation:"Crossover cables connect like devices (switch-switch, router-router, PC-PC) when Auto-MDIX is not supported. Modern devices support Auto-MDIX which automatically adjusts — straight-through works for most connections today."
  },
  {
    id:78, topic:"Fundamentals", subtopic:"Duplex",
    q:"What is a duplex mismatch and what does it cause?",
    options:["Two devices using different VLANs","One device in full-duplex, the other in half-duplex — causes collisions and poor performance","Two routers with different routing protocols","MTU size difference between two links"],
    answer:1, explanation:"Duplex mismatch occurs when one end is full-duplex (sends and receives simultaneously) and the other is half-duplex (can only do one at a time). Results in late collisions, errors, and very poor throughput."
  },
  {
    id:79, topic:"Security", subtopic:"DAI",
    q:"What does Dynamic ARP Inspection (DAI) protect against?",
    options:["DHCP starvation","ARP spoofing/poisoning","MAC flooding","Rogue DHCP servers"],
    answer:1, explanation:"DAI validates ARP packets against the DHCP snooping binding table. It drops ARP replies where the IP-to-MAC mapping doesn't match, preventing ARP spoofing/man-in-the-middle attacks."
  },
  {
    id:80, topic:"Routing", subtopic:"OSPFv2",
    q:"What is the OSPF router-id selection order?",
    options:["Highest active interface IP, then loopback, then manual"],
    options:["Manual RID > highest loopback IP > highest active interface IP","Highest active interface IP > loopback > manual","Lowest interface IP > manual RID","Manual RID > lowest loopback IP > lowest interface IP"],
    answer:0, explanation:"OSPF RID priority: 1) Manually configured (router-id command), 2) Highest IP on a loopback interface, 3) Highest IP on any active interface. Loopbacks never go down, making them ideal for stable RIDs."
  },
  {
    id:81, topic:"Routing", subtopic:"OSPFv2",
    q:"Two OSPF neighbors are stuck in EXSTART state. What is the most likely cause?",
    options:["Area mismatch","MTU mismatch","Hello timer mismatch","Authentication mismatch"],
    answer:1, explanation:"EXSTART/EXCHANGE stuck state is classically caused by MTU mismatch. Use 'ip ospf mtu-ignore' on the interface or fix the MTU. Area/timer mismatches prevent reaching even 2WAY state."
  },
  {
    id:82, topic:"IP Services", subtopic:"QoS",
    q:"What does QoS prioritize?",
    options:["Security over performance","Certain traffic types over others during congestion","Faster CPUs for routing","Encrypting sensitive flows"],
    answer:1, explanation:"QoS (Quality of Service) manages bandwidth, delay, jitter, and packet loss by prioritizing certain traffic (e.g., VoIP over bulk FTP) during congestion. Uses mechanisms like DSCP marking, queuing, and shaping."
  },
  {
    id:83, topic:"Switching", subtopic:"VTP",
    q:"Which VTP mode allows a switch to create and modify VLANs?",
    options:["Client","Transparent","Server","Pruning"],
    answer:2, explanation:"VTP Server: can create/modify/delete VLANs, syncs to domain. VTP Client: receives updates, cannot modify. VTP Transparent: ignores VTP updates, only forwards them, manages own local VLAN DB."
  },
  {
    id:84, topic:"Fundamentals", subtopic:"IPv6",
    q:"Which command enables IPv6 on a Cisco interface and auto-generates an EUI-64 address?",
    options:["ipv6 address dhcp","ipv6 address autoconfig","ipv6 address 2001:db8::/64 eui-64","ipv6 enable"],
    answer:2, explanation:"'ipv6 address [prefix]/64 eui-64' auto-generates the interface ID using the MAC address (EUI-64 format). 'autoconfig' uses SLAAC. 'ipv6 enable' only assigns a link-local address."
  },
  {
    id:85, topic:"Fundamentals", subtopic:"IPv6",
    q:"What is the IPv6 equivalent of an IPv4 broadcast?",
    options:["FF02::1 (all-nodes multicast)","FF02::2 (all-routers multicast)","FE80::FF (link-local broadcast)","There is no broadcast in IPv6"],
    answer:3, explanation:"IPv6 has NO broadcast. It uses multicast instead. FF02::1 = all nodes, FF02::2 = all routers. Solicited-node multicast replaces ARP. This is a key difference from IPv4."
  },
  {
    id:86, topic:"Routing", subtopic:"Static Routes",
    q:"What is a summary route and why use it?",
    options:["A route to a single host","A route that represents multiple networks in one entry, reducing routing table size","A backup route with higher AD","A default route for the entire network"],
    answer:1, explanation:"Route summarization (supernetting) combines multiple contiguous networks into one entry (e.g., 10.0.0.0/16 instead of 16 /20 networks). Reduces table size, memory, and SPF calculations."
  },
  {
    id:87, topic:"Security", subtopic:"Device Hardening",
    q:"Which command encrypts all plaintext passwords in the Cisco running config?",
    options:["enable secret","service password-encryption","password encrypt all","crypto password"],
    answer:1, explanation:"'service password-encryption' applies weak Type 7 (reversible) encryption to all plaintext passwords in config. 'enable secret' uses MD5 (Type 5) — always prefer 'enable secret' over 'enable password'."
  },
  {
    id:88, topic:"Management", subtopic:"Console Access",
    q:"Which line command sets a timeout on console sessions?",
    options:["session-timeout 5","exec-timeout 5 0","line timeout 5","idle-timeout 300"],
    answer:1, explanation:"'exec-timeout [minutes] [seconds]' under 'line console 0' or 'line vty 0 4' sets the inactivity timeout. 'exec-timeout 0 0' disables the timeout. Default is 10 minutes."
  },
  {
    id:89, topic:"Routing", subtopic:"BGP",
    q:"What is the primary use of BGP in enterprise networks?",
    options:["Internal routing between buildings","Connecting to the Internet via ISPs (eBGP)","Replacing OSPF in large campuses","VLAN routing"],
    answer:1, explanation:"BGP (Border Gateway Protocol) is the routing protocol of the Internet. Enterprises use eBGP to connect to ISPs and exchange routes. iBGP is used internally in large provider networks."
  },
  {
    id:90, topic:"Fundamentals", subtopic:"Ethernet",
    q:"What is the maximum frame size for standard Ethernet?",
    options:["512 bytes","1518 bytes","9000 bytes","1500 bytes"],
    answer:1, explanation:"Standard Ethernet MTU = 1500 bytes payload + 18 bytes header = 1518 bytes max frame. Jumbo frames (up to 9000 bytes) require explicit configuration on all devices in the path."
  },

  // ── EXTRA ROUTING DRILL ───────────────────────────────────────────────────
  {
    id:91, topic:"Routing", subtopic:"Troubleshooting",
    q:"A router shows 'OSPF: 10.1.1.2 DEAD, state INIT'. What does this mean?",
    options:["The neighbor's OSPF process has crashed","The router received a Hello from 10.1.1.2 but has not received one back — one-way communication","The neighbor has been removed from the LSDB","Area mismatch detected"],
    answer:1, explanation:"INIT state means the router has received a Hello from the neighbor but the neighbor has not yet included this router's RID in its own Hello. Check: ACL blocking Hellos back, mismatched Hello intervals."
  },
  {
    id:92, topic:"Routing", subtopic:"OSPFv2",
    q:"What is the purpose of the OSPF LSA Type 5?",
    options:["Describes intra-area router links","Describes network links on broadcast segments","Redistributes external routes into OSPF","Summarizes routes between areas"],
    answer:2, explanation:"Type 5 AS External LSAs carry routes redistributed INTO OSPF from other protocols (BGP, EIGRP, static). Generated by ASBRs (Autonomous System Boundary Routers). Flooded throughout the OSPF domain."
  },
  {
    id:93, topic:"Routing", subtopic:"Route Redistribution",
    q:"Which command redistributes static routes into OSPF?",
    options:["redistribute static metric 20 subnets","import static","redistribute all static","ospf import static"],
    answer:0, explanation:"Under 'router ospf': 'redistribute static subnets' — 'subnets' keyword is required to include classless (non-classfull) routes. Without 'subnets', only classful networks are redistributed."
  },
  {
    id:94, topic:"Switching", subtopic:"MAC Table",
    q:"What happens when a switch receives a frame with an unknown destination MAC?",
    options:["Drops the frame","Sends it back to the source","Floods it out all ports except the incoming port","Sends an ARP request"],
    answer:2, explanation:"Unknown unicast flooding: the switch forwards the frame out all ports except the one it was received on. This allows the destination to receive it. The source MAC is already learned."
  },
  {
    id:95, topic:"Switching", subtopic:"MAC Table",
    q:"How does a switch learn MAC addresses?",
    options:["ARP requests from hosts","By reading the SOURCE MAC of incoming frames","CDP advertisements","Manual configuration only"],
    answer:1, explanation:"Switches build their MAC table by reading the SOURCE MAC address of every incoming frame and associating it with the ingress port. This is transparent learning — no protocol needed."
  },
  {
    id:96, topic:"Fundamentals", subtopic:"Subnetting",
    q:"A company needs 500 hosts. Which subnet mask provides exactly enough space?",
    options:["/22","/23","/24","/21"],
    answer:1, explanation:"/23 = 512 addresses - 2 = 510 usable hosts. /24 = 254 (not enough). /22 = 1022 hosts (wasteful but works). /23 is the most efficient choice."
  },
  {
    id:97, topic:"Routing", subtopic:"Static Routes",
    q:"What is the AD of a default static route configured as 'ip route 0.0.0.0 0.0.0.0 [next-hop]'?",
    options:["0","1","5","254"],
    answer:1, explanation:"Static routes have AD 1 by default regardless of destination. The 0.0.0.0 0.0.0.0 network/mask makes it a default route — it matches any destination not found in the routing table."
  },
  {
    id:98, topic:"Management", subtopic:"Telnet vs SSH",
    q:"Why is SSH preferred over Telnet for device management?",
    options:["SSH is faster","SSH uses TCP while Telnet uses UDP","SSH encrypts traffic; Telnet sends in plaintext","SSH supports more commands"],
    answer:2, explanation:"Telnet sends all data including passwords in plaintext — easily captured with a packet sniffer. SSH (Secure Shell) encrypts the entire session. Always use SSH version 2."
  },
  {
    id:99, topic:"IP Services", subtopic:"FHRP",
    q:"Which FHRP is an open standard (non-Cisco-proprietary)?",
    options:["HSRP","VRRP","GLBP","IRDP"],
    answer:1, explanation:"VRRP (Virtual Router Redundancy Protocol, RFC 5798) is the open standard equivalent of HSRP. GLBP is Cisco-proprietary and adds load balancing. HSRP is also Cisco-proprietary."
  },
  {
    id:100, topic:"Routing", subtopic:"OSPFv2",
    q:"You need OSPF to prefer a FastEthernet link over a GigabitEthernet link. What do you change?",
    options:["Increase the GigEthernet interface bandwidth","Manually set a higher OSPF cost on the GigE interface","Lower the OSPF priority on GigE","Change the reference bandwidth on FastEthernet only"],
    answer:1, explanation:"Lower cost = preferred path. To make GigE LESS preferred, increase its cost with 'ip ospf cost [value]'. Or lower the FastEthernet cost. Manual cost overrides automatic calculation."
  }
];
