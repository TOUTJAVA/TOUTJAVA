import { PageHeader } from "@/components/page-header";
import { vpnServices } from "@/lib/data";
import { VpnProviderCard } from "@/components/vpn-provider-card";

export default function VpnPage() {
  return (
    <div>
      <PageHeader
        title="Services VPN"
        description="Sécurisez votre connexion en achetant un plan VPN auprès de fournisseurs de confiance."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vpnServices.map((service) => (
          <VpnProviderCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
