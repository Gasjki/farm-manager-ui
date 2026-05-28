<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ShowroomProductController extends AbstractController
{
    #[Route('/showroom/{category}/{slug}', name: 'showroom_product', methods: ['GET'])]
    public function index(string $category, string $slug): Response
    {
        return $this->render('AcmeDomain/showroom/product.html.twig', [
            'category' => $category,
            'slug'     => $slug,
        ]);
    }
}

