import useBreadcrumbs from "@/hooks/useBreadcrumbs";
import { Anchor, Box, Breadcrumbs } from "@mantine/core";
import Link from "next/link";

function LayoutBreadcrumbs() {
  const { breadcrumbs } = useBreadcrumbs();

  if (breadcrumbs.length === 0) return null;

  return (
    <Box style={{ overflowX: "clip" }}>
      <Breadcrumbs mb={4}>
        {breadcrumbs.map((item, index) => (
          <Anchor href={item.href} key={index} component={Link}>
            {item.text}
          </Anchor>
        ))}
      </Breadcrumbs>
    </Box>
  );
}

export default LayoutBreadcrumbs;
